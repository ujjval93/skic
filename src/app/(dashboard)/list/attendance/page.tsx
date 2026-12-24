import Pagination from "@/components/Pagination";
import PageHeading from "@/components/PageHeading";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import prisma from "@/lib/prisma";
import { markableClassesWhere } from "@/lib/classAccess";
import { ITEM_PER_PAGE } from "@/lib/settings";
import { todayIST, validSchoolDate } from "@/lib/today";
import { auth } from "@clerk/nextjs/server";
import type { Prisma } from "@prisma/client";
import Link from "next/link";
import { redirect } from "next/navigation";

type Row = {
  id: number;
  date: Date;
  present: boolean;
  student: {
    name: string;
    surname: string;
    class: { name: string } | null;
  };
};

const AttendanceListPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) => {
  const { userId, sessionClaims } = await auth();
  const role = (sessionClaims?.metadata as { role?: string })?.role;
  if (!userId) redirect("/sign-in");

  const sp = await searchParams;
  const p = Math.max(1, parseInt(sp.page ?? "1") || 1);
  const today = todayIST();
  const staff = role === "admin" || role === "teacher";

  const date = validSchoolDate(sp.date) ? sp.date : undefined;
  const parsedClass = sp.classId ? parseInt(sp.classId) : NaN;
  const classId = staff && !Number.isNaN(parsedClass) ? parsedClass : undefined;
  const search = sp.search?.trim();

  // WHO CAN SEE WHAT
  const and: Prisma.AttendanceWhereInput[] = [{ lessonId: null }];

  if (role === "student") and.push({ studentId: userId });
  else if (role === "parent") and.push({ student: { parentId: userId } });
  else if (role === "teacher")
    and.push({ student: { class: markableClassesWhere(role, userId) } });
  else if (role !== "admin") and.push({ id: -1 }); // unknown role sees nothing

  // FILTERS
  if (classId) and.push({ student: { classId } });
  if (date) and.push({ date: new Date(`${date}T00:00:00.000Z`) });
  if (search)
    and.push({
      student: {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { surname: { contains: search, mode: "insensitive" } },
        ],
      },
    });

  const where: Prisma.AttendanceWhereInput = { AND: and };

  const countQuery = prisma.attendance.groupBy({ by: ["present"], where, _count: true });
  const [data, counts, classes] = await prisma.$transaction([
    prisma.attendance.findMany({
      where,
      include: {
        student: {
          select: {
            name: true,
            surname: true,
            class: { select: { name: true } },
          },
        },
      },
      orderBy: [{ date: "desc" }, { student: { name: "asc" } }],
      take: ITEM_PER_PAGE,
      skip: ITEM_PER_PAGE * (p - 1),
    }),
    countQuery,
    prisma.class.findMany({
      where: staff ? markableClassesWhere(role, userId) : { id: -1 },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  const total = counts.reduce((sum, row) => sum + row._count, 0);
  const presentCount = counts.find(row => row.present)?._count ?? 0;
  const absentCount = total - presentCount;
  const percent = total ? Math.round((presentCount / total) * 100) : 0;
  const showStudent = role !== "student";

  const columns = [
    { header: "Date", accessor: "date" },
    ...(showStudent ? [{ header: "Student", accessor: "student" }] : []),
    {
      header: "Class",
      accessor: "class",
      className: "hidden md:table-cell",
    },
    { header: "Status", accessor: "status" },
  ];

  const renderRow = (item: Row) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 text-sm even:bg-slate-50 hover:bg-lamaPurpleLight"
    >
      <td className="p-4">
        {item.date.toLocaleDateString("en-IN", {
          timeZone: "UTC",
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </td>
      {showStudent && (
        <td>
          {item.student.name} {item.student.surname}
        </td>
      )}
      <td className="hidden md:table-cell">{item.student.class?.name ?? "-"}</td>
      <td>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            item.present
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {item.present ? "Present" : "Absent"}
        </span>
      </td>
    </tr>
  );

  return (
    <div className="mx-3 mt-0 flex-1 pb-5 sm:mx-5">
      {/* TOP */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <PageHeading title="Attendance" description="Record and review daily attendance." />
        <div className="flex flex-wrap items-center gap-3">
          {showStudent && <TableSearch />}
          {staff && (
            <Link
              href="/list/attendance/mark"
              className="shrink-0 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Mark attendance
            </Link>
          )}
        </div>
      </div>

      {/* FILTERS */}
      <form method="get" className="mt-4 flex flex-wrap items-end gap-2">
        {search && <input type="hidden" name="search" value={search} />}

        {staff && (
          <label className="flex flex-col gap-1">
            <span className="text-xs text-slate-500">Class</span>
            <select
              name="classId"
              defaultValue={classId ?? ""}
              className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-400"
            >
              <option value="">All classes</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="flex flex-col gap-1">
          <span className="text-xs text-slate-500">Date</span>
          <input
            type="date"
            name="date"
            max={today}
            defaultValue={date ?? ""}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-400"
          />
        </label>

        <button
          type="submit"
          className="h-10 rounded-lg bg-slate-800 px-4 text-sm font-medium text-white hover:bg-slate-900"
        >
          Filter
        </button>

        {(classId || date || search) && (
          <Link
            href="/list/attendance"
            className="h-10 px-2 text-sm leading-10 text-blue-600 hover:underline"
          >
            Clear
          </Link>
        )}
      </form>

      {/* SUMMARY */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Records</p>
          <p className="text-xl font-semibold">{total}</p>
        </div>
        <div className="rounded-lg bg-green-50 p-3">
          <p className="text-xs text-green-700">Present</p>
          <p className="text-xl font-semibold text-green-700">{presentCount}</p>
        </div>
        <div className="rounded-lg bg-red-50 p-3">
          <p className="text-xs text-red-700">Absent</p>
          <p className="text-xl font-semibold text-red-700">{absentCount}</p>
        </div>
        <div className="rounded-lg bg-blue-50 p-3">
          <p className="text-xs text-blue-700">Attendance</p>
          <p className="text-xl font-semibold text-blue-700">{percent}%</p>
        </div>
      </div>

      {/* LIST */}
      <Table columns={columns} renderRow={renderRow} data={data} />

      {/* PAGINATION */}
      <Pagination page={p} count={total} />
    </div>
  );
};

export default AttendanceListPage;