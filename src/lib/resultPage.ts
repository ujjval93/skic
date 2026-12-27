import { Prisma } from "@prisma/client";
import prisma from "./prisma";
import { ITEM_PER_PAGE } from "./settings";

export type ResultList = {
  id: number;
  title: string;
  studentName: string;
  studentSurname: string;
  teacherName: string;
  teacherSurname: string;
  score: number;
  className: string;
  startTime: Date;
};


type Request = {
  userId: string;
  role: string;
  page: number;
  studentId?: string;
  search?: string;
};

// Only the authenticated viewer determines scope. Filters can only narrow it.
export async function resultPage({ userId, role, page, studentId, search }: Request) {
  if (!userId) return null;
  const filters = [Prisma.sql`(r."examId" IS NOT NULL OR r."assignmentId" IS NOT NULL)`];
  switch (role) {
    case "student":
      filters.push(Prisma.sql`r."studentId" = ${userId}`);
      break;
    case "parent":
      filters.push(Prisma.sql`r."studentId" IN (SELECT id FROM "Student" WHERE "parentId" = ${userId})`);
      break;
    case "teacher":
      filters.push(Prisma.sql`(
        r."examId" IN (SELECT e.id FROM "Exam" e JOIN "Lesson" l ON l.id = e."lessonId" WHERE l."teacherId" = ${userId})
        OR (r."examId" IS NULL AND r."assignmentId" IN (
          SELECT a.id FROM "Assignment" a JOIN "Lesson" l ON l.id = a."lessonId" WHERE l."teacherId" = ${userId}
        ))
      )`);
      break;
    case "admin":
      break;
    default:
      return null;
  }
  if (role !== "student" && typeof studentId === "string" && studentId) {
    filters.push(Prisma.sql`r."studentId" = ${studentId}`);
  }
  if (typeof search === "string" && search.trim()) {
    const pattern = "%" + search.trim().replace(/[\\%_]/g, "\\$&") + "%";
    filters.push(Prisma.sql`(
      r."examId" IN (SELECT id FROM "Exam" WHERE title ILIKE ${pattern})
      OR r."assignmentId" IN (SELECT id FROM "Assignment" WHERE title ILIKE ${pattern})
      OR r."studentId" IN (SELECT id FROM "Student" WHERE name ILIKE ${pattern} OR surname ILIKE ${pattern})
    )`);
  }

  // One database round trip. Join display fields only after pagination.
  // The left join preserves the count even when a requested page is empty.
  const rows = await prisma.$queryRaw<(ResultList & { total: number })[]>`
    WITH allowed AS NOT MATERIALIZED (
      SELECT r.* FROM "Result" r WHERE ${Prisma.join(filters, " AND ")}
    ), slice AS (
      SELECT * FROM allowed ORDER BY id DESC
      LIMIT ${ITEM_PER_PAGE} OFFSET ${(page - 1) * ITEM_PER_PAGE}
    )
    SELECT totals.total, r.id, r.score, COALESCE(e.title, a.title) AS title,
      COALESCE(e."startTime", a."startDate") AS "startTime",
      s.name AS "studentName", s.surname AS "studentSurname",
      t.name AS "teacherName", t.surname AS "teacherSurname", c.name AS "className"
    FROM (SELECT count(*)::int AS total FROM allowed) totals
    LEFT JOIN slice r ON true
    LEFT JOIN "Student" s ON s.id = r."studentId"
    LEFT JOIN "Exam" e ON e.id = r."examId"
    LEFT JOIN "Assignment" a ON a.id = r."assignmentId"
    LEFT JOIN "Lesson" l ON l.id = COALESCE(e."lessonId", a."lessonId")
    LEFT JOIN "Teacher" t ON t.id = l."teacherId"
    LEFT JOIN "Class" c ON c.id = l."classId"
    ORDER BY r.id DESC
  `;
  return { data: rows.filter(row => row.id != null), count: rows[0].total };
}
