import { classLevel } from "./schoolClass";
import { registerKey, allocateUsernames } from "./studentIdentity";
import { fallbackKey, readRegister } from "./register";
import prisma from "./prisma";

export async function importRegister(file: Buffer, save: boolean, includeMissing = false) {
  const { entries, total, issues, sheet } = await readRegister(file, includeMissing);
  const rolls = entries.map(s => s.roll).filter(Boolean);
  const fallback = entries.map(fallbackKey);
  const keys = entries.map((s,i) => s.roll ? registerKey(s.label, s.year, s.roll) : fallback[i]);
  return prisma.$transaction(async tx => {
    const existing = await tx.student.findMany({
      where: { OR: [{ rollNumber: { in: rolls } }, { registerKey: { in: [...keys, ...fallback] } },
        { class: { name: { in: [...new Set(entries.filter(s => !s.roll).map(s => s.label))] } } }] },
      select: { name: true, motherName: true, fatherName: true, birthday: true, rollNumber: true, registerKey: true, academicYear: true, class: { select: { name: true } } },
    });
    const taken = new Set(existing.flatMap(s => [
      s.registerKey, s.rollNumber && registerKey(s.class.name, s.academicYear, s.rollNumber),
    ]));
    const known = new Set(existing.map(s => fallbackKey({
      name: s.name, mother: s.motherName ?? "", father: s.fatherName ?? "",
      birthday: s.birthday, label: s.class.name, year: s.academicYear,
    })));
    const fresh = entries.filter((s, i) => !taken.has(keys[i]) && !taken.has(fallback[i]) &&
      (s.roll || !known.has(fallback[i])));
    const groups = new Map<string, number>();
    for (const s of fresh) groups.set(s.label, (groups.get(s.label) ?? 0) + 1);
    const classes = await tx.class.findMany({
      where: { name: { in: [...groups.keys()] } },
      include: { grade: true, _count: { select: { students: true } } },
    });
    const blocked = classes.filter(c => c.grade.level !== classLevel(c.name) ||
      c._count.students + (groups.get(c.name) ?? 0) > c.capacity).map(c => c.name);
    const result = { sheet, total, issues, blocked, existing: entries.length - fresh.length,
      groups: Object.fromEntries(groups), ready: fresh.length, saved: 0 };
    if (!save || blocked.length || !fresh.length) return result;

    const levels = [...new Set(fresh.map(s => s.level))];
    await tx.grade.createMany({ data: levels.map(level => ({ level })), skipDuplicates: true });
    const grades = await tx.grade.findMany({ where: { level: { in: levels } } });
    await tx.class.createMany({
      data: [...groups].map(([name, capacity]) => ({
        name, capacity, gradeId: grades.find(g => g.level === classLevel(name))!.id,
      })), skipDuplicates: true,
    });
    const byName = new Map((await tx.class.findMany()).map(c => [c.name, c]));
    const usernames = await allocateUsernames(tx, fresh.length);
    const inserted = await tx.student.createMany({ data: fresh.map((s, i) => {
      const group = byName.get(s.label)!;
      return {
        id: "register_" + usernames[i], username: usernames[i], rollNumber: s.roll || null,
        registerKey: s.roll ? registerKey(s.label, s.year, s.roll) : fallbackKey(s),
        name: s.name, surname: "", academicYear: s.year,
        motherName: s.mother || null, fatherName: s.father || null,
        birthday: s.birthday, address: s.address, sex: s.sex,
        gradeId: group.gradeId, classId: group.id,
      };
    }) });
    return { ...result, saved: inserted.count };
  }, { isolationLevel: "Serializable", timeout: 30000 });
}
