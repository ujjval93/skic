import { cache } from "react";
import prisma from "@/lib/prisma";
import FormModal from "./FormModal";
import { auth } from "@clerk/nextjs/server";

export type RelatedData = {
  teachers?: { id: string; name: string; surname: string }[];
  grades?: { id: number; level: number }[];
  subjects?: { id: number; name: string }[];
  lessons?: { id: number; name: string }[];
  classes?: { id: number; name: string; capacity: number; _count: { students: number } }[];
  announcementClasses?: { id: number; name: string }[];
};

export type FormContainerProps = {
  table:
    | "teacher"
    | "student"
    | "parent"
    | "subject"
    | "class"
    | "lesson"
    | "exam"
    | "assignment"
    | "result"
    | "attendance"
    | "event"
    | "announcement";
  type: "create" | "update" | "delete";
  data?: object;
  id?: number | string;
};

// React cache is scoped to a single server render, including the permission context.
const lookup = cache(async (table: FormContainerProps["table"]) => {
  let relatedData: RelatedData = {};
  switch (table) {
    case "subject": {
      const subjectTeachers = await prisma.teacher.findMany({
        select: { id: true, name: true, surname: true },
      });
      relatedData = { teachers: subjectTeachers };
      break;
    }

    case "class": {
      const classGrades = await prisma.grade.findMany({
        select: { id: true, level: true },
      });
      const classTeachers = await prisma.teacher.findMany({
        select: { id: true, name: true, surname: true },
      });
      relatedData = { teachers: classTeachers, grades: classGrades };
      break;
    }

    case "teacher": {
      const teacherSubjects = await prisma.subject.findMany({
        select: { id: true, name: true },
      });
      relatedData = { subjects: teacherSubjects };
      break;
    }

    case "student": {
      const studentGrades = await prisma.grade.findMany({
        select: { id: true, level: true },
      });
      const studentClasses = await prisma.class.findMany({
        select: { id: true, name: true, capacity: true, _count: { select: { students: true } } },
      });
      relatedData = { classes: studentClasses, grades: studentGrades };
      break;
    }

    case "exam": {
      const { userId, sessionClaims } = await auth();
      const role = (sessionClaims?.metadata as { role?: string })?.role;
      if (!userId || (role !== "admin" && role !== "teacher")) return { lessons: [] };
      const examLessons = await prisma.lesson.findMany({
        where: {
          ...(role === "teacher" ? { teacherId: userId } : {}),
        },
        select: { id: true, name: true },
      });
      relatedData = { lessons: examLessons };
      break;
    }

    case "announcement": {
      const announcementClasses = await prisma.class.findMany({
        select: { id: true, name: true },
      });
      relatedData = { announcementClasses };
      break;
    }

    default:
      break;
  }
  return relatedData;
});

const FormContainer = async ({ table, type, data, id }: FormContainerProps) => {
  const relatedData = type === "delete" ? {} : await lookup(table);

  return (
    <div className="">
      <FormModal
        table={table}
        type={type}
        data={data}
        id={id}
        relatedData={relatedData}
      />
    </div>
  );
};

export default FormContainer;