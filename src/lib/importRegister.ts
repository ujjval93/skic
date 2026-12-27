import { classLevel } from "./schoolClass";
import { registerKey, allocateUsernames } from "./studentIdentity";
import { readRegister } from "./register";
import prisma from "./prisma";

export async function importRegister(file: Buffer, save: boolean) {
  const { entries, total, issues } = await readRegister(file);
  const rolls = entries.map(s => s.roll);
  const keys = entries.map(s => registerKey(s.label, s.year, s.roll));
  return prisma.$transaction(async tx => {
    const existing = await tx.student.findMany({
      where: { OR: [{ rollNumber: { in: rolls } }, { registerKey: { in: keys } }] },
      select: { rollNumber: true, registerKey: true, academicYear: true, class: { select: { name: true } } },
    });
    const taken = new Set(existing.flatMap(s => [
      s.registerKey, s.rollNumber && registerKey(s.class.name, s.academicYear, s.rollNumber),
    ]));
    const fresh = entries.filter((_, i) => !taken.has(keys[i]));
    const groups = new Map<string, number>();
    for (const s of fresh) groups.set(s.label, (groups.get(s.label) ?? 0) + 1);
    const classes = await tx.class.findMany({
      where: { name: { in: [...groups.keys()] } },
      include: { grade: true, _count: { select: { students: true } } },
    });
    const blocked = classes.filter(c => c.grade.level !== classLevel(c.name) ||
      c._count.students + (groups.get(c.name) ?? 0) > c.capacity).map(c => c.name);
    const result = { total, issues, blocked, existing: entries.length - fresh.length,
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
        id: "register_" + usernames[i], username: usernames[i], rollNumber: s.roll,
        registerKey: registerKey(s.label, s.year, s.roll),
        name: s.name, surname: "", academicYear: s.year,
        motherName: s.mother || null, fatherName: s.father || null,
        birthday: s.birthday, address: s.address, sex: s.sex,
        gradeId: group.gradeId, classId: group.id,
      };
    }) });
    return { ...result, saved: inserted.count };
  }, { isolationLevel: "Serializable", timeout: 30000 });
}
