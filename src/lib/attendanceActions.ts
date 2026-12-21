"use server";

import prisma from "@/lib/prisma";
import { todayIST } from "@/lib/today";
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

  // The admin rule is checked here on the server, not just in the page.
  if (!userId || (role !== "admin" && role !== "teacher"))
  return { ok: false, error: "Only the administrator or teachers can mark attendance." };

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr))
    return { ok: false, error: "Invalid date." };
  if (dateStr > todayIST())
    return { ok: false, error: "You cannot mark attendance for a future date." };

  const date = new Date(`${dateStr}T00:00:00.000Z`);

  // Only accept students who really belong to this class
  const members = await prisma.student.findMany({
    where: { classId },
    select: { id: true },
  });
  const allowed = new Set(members.map((m) => m.id));
  const clean = entries.filter((e) => allowed.has(e.studentId));

  if (clean.length === 0)
    return { ok: false, error: "No students to save." };

  // Replace that day's daily records for these students, then save the new ones
  await prisma.$transaction([
    prisma.attendance.deleteMany({
      where: {
        studentId: { in: clean.map((e) => e.studentId) },
        date,
        lessonId: null,
      },
    }),
    prisma.attendance.createMany({
      data: clean.map((e) => ({
        studentId: e.studentId,
        date,
        present: e.present,
      })),
    }),
  ]);

  revalidatePath("/list/attendance");
  revalidatePath("/list/attendance/mark");
  return { ok: true, error: "", count: clean.length };
}