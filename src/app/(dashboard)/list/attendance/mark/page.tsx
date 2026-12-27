import AttendanceMarker from "@/components/AttendanceMarker";
import { markableClassesWhere } from "@/lib/classAccess";
import PageHeading from "@/components/PageHeading";
import prisma from "@/lib/prisma";
import { todayIST, validSchoolDate } from "@/lib/today";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { redirect } from "next/navigation";

const MarkAttendancePage = async ({
  searchParams,
}: {
  searchParams: Promise<{ classId?: string; date?: string }>;
}) => {
  const { userId, sessionClaims } = await auth();
  const role = (sessionClaims?.metadata as { role?: string })?.role;
  if (!userId) redirect("/sign-in");
  if (role !== "admin" && role !== "teacher") redirect("/list/attendance");
  
  const sp = await searchParams;
  const today = todayIST();
  const date = validSchoolDate(sp.date) ? sp.date : today;

  const parsedClass = sp.classId ? parseInt(sp.classId) : NaN;

  const classes = await prisma.class.findMany({
    where: markableClassesWhere(role, userId),
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  const classId = classes.find(c => c.id === parsedClass)?.id;
  let students: {
    id: string;
    name: string;
    username: string;
    present: boolean | null;
  }[] = [];
  let hasSaved = false;

  if (classId) {
    const list = await prisma.student.findMany({
      where: { classId },
      select: { id: true, name: true, surname: true, username: true },
      orderBy: [{ name: "asc" }, { surname: "asc" }],
    });

    const records = await prisma.attendance.findMany({
      where: {
        studentId: { in: list.map((s) => s.id) },
        date: new Date(`${date}T00:00:00.000Z`),
        lessonId: null,
      },
      select: { studentId: true, present: true },
    });

    const saved = new Map(records.map((r) => [r.studentId, r.present]));
    hasSaved = records.length > 0;

    students = list.map((s) => ({
      id: s.id,
      name: `${s.name} ${s.surname}`,
      username: s.username,
      present: saved.has(s.id) ? (saved.get(s.id) as boolean) : null,
    }));
  }

  return (
    <div className="mx-3 mt-0 flex-1 pb-5 sm:mx-5">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <PageHeading title="Mark attendance" description="Take attendance for a class." />
        <Link
          href="/list/attendance"
          className="text-sm text-blue-600 hover:underline"
        >
          View records
        </Link>
      </div>

      {/* The key resets the checkboxes whenever the class or date changes */}
      <AttendanceMarker
        key={`${classId ?? "none"}-${date}`}
        classes={classes}
        classId={classId}
        date={date}
        today={today}
        students={students}
        hasSaved={hasSaved}
      />
    </div>
  );
};

export default MarkAttendancePage;