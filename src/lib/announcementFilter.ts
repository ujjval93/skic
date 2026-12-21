import type { Prisma } from "@prisma/client";

export function announcementWhere(
  role: string | undefined,
  userId: string
): Prisma.AnnouncementWhereInput {
  if (role === "admin") return {};

  const classFilter: Prisma.ClassWhereInput | undefined =
    role === "teacher"
      ? { lessons: { some: { teacherId: userId } } }
      : role === "student"
      ? { students: { some: { id: userId } } }
      : role === "parent"
      ? { students: { some: { parentId: userId } } }
      : undefined;

  return classFilter
    ? { OR: [{ classId: null }, { class: classFilter }] }
    : { classId: null };
}