import type { Prisma } from "@prisma/client";

export function announcementWhere(role: string | undefined, userId: string): Prisma.AnnouncementWhereInput {
  if (!userId) return { OR: [] };
  if (role === "admin") return {};
  let audience: Prisma.ClassWhereInput;
  switch (role) {
    case "teacher": audience = { lessons: { some: { teacherId: userId } } }; break;
    case "student": audience = { students: { some: { id: userId } } }; break;
    case "parent": audience = { students: { some: { parentId: userId } } }; break;
    default: return { OR: [] };
  }
  return { OR: [{ classId: null }, { class: audience }] };
}
