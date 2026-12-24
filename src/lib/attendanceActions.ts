"use server";

import prisma from "@/lib/prisma";
import { validSchoolDate } from "@/lib/today";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { markableClassesWhere } from "@/lib/classAccess";

type Entry = { studentId: string; present: boolean };

export async function saveAttendance(
  classId: number,
  dateStr: string,
  entries: Entry[]
): Promise<{ ok: boolean; error: string; count?: number }> {
  const { userId, sessionClaims } = await auth();
  const role = (sessionClaims?.metadata as { role?: string })?.role;

  if (!userId || (role !== "admin" && role !== "teacher"))
    return { ok: false, error: "Only staff can mark attendance." };

  if (!validSchoolDate(dateStr) || !Number.isSafeInteger(classId))
    return { ok: false, error: "Invalid class or date." };
  if (!Array.isArray(entries) || !entries.length ||
      entries.some(e => !e || typeof e.studentId !== "string" || typeof e.present !== "boolean") ||
      new Set(entries.map(e => e.studentId)).size !== entries.length)
    return { ok: false, error: "Invalid attendance entries." };

  const date = new Date(dateStr);
  try {
    await prisma.$transaction(async tx => {
      const group = await tx.class.findFirstOrThrow({
        where: { id: classId, ...markableClassesWhere(role, userId) },
        select: { students: { select: { id: true } } },
      });
      const members = new Set(group.students.map(s => s.id));
      if (entries.length !== members.size || entries.some(e => !members.has(e.studentId)))
        throw new Error("Class roster changed");
      await tx.attendance.deleteMany({
        where: { studentId: { in: [...members] }, date, lessonId: null },
      });
      await tx.attendance.createMany({
        data: entries.map(({ studentId, present }) => ({ studentId, date, present })),
      });
    }, { isolationLevel: "Serializable" });
  } catch {
    return { ok: false, error: "Could not save. Reload the class and try again." };
  }

  revalidatePath("/list/attendance");
  revalidatePath("/list/attendance/mark");
  return { ok: true, error: "", count: entries.length };
}