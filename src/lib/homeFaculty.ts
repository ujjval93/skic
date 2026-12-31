import type { Prisma } from "@prisma/client";

export const facultyQuery = {
  where: { showOnHomepage: true },
  orderBy: [{ surname: "asc" }, { name: "asc" }, { id: "asc" }],
  select: {
    name: true, surname: true, img: true, qualification: true, designation: true,
    subjects: { select: { name: true }, orderBy: { name: "asc" } },
  },
} satisfies Prisma.TeacherFindManyArgs;

type Row = Prisma.TeacherGetPayload<typeof facultyQuery>;

export function facultyCard(row: Row) {
  return {
    name: [row.name.trim(), row.surname.trim()].filter(Boolean).join(" "),
    photo: row.img && /^https:\/\/res\.cloudinary\.com\/[\w-]+\/image\/upload\//.test(row.img)
      ? row.img : undefined,
    qualification: row.qualification || undefined,
    designation: row.designation || "Teacher",
    subject: row.subjects.map(s => s.name).join(", ") || undefined,
  };
}
