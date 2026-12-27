import FormContainer from "@/components/FormContainer";
import PageHeading from "@/components/PageHeading";
import Pagination from "@/components/Pagination";
import Table from "@/components/Table";
import TableSearch from "@/components/TableSearch";
import { resultPage, type ResultList } from "@/lib/resultPage";
import { notFound } from "next/navigation";
import { ITEM_PER_PAGE } from "@/lib/settings";

import Image from "next/image";

import { auth } from "@clerk/nextjs/server";

const ResultListPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) => {

const { userId, sessionClaims } = await auth();
const role = (sessionClaims?.metadata as { role?: string })?.role;
if (!userId || !role) notFound();
const dateFormat = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata" });


const columns = [
  {
    header: "Title",
    accessor: "title",
  },
  {
    header: "Student",
    accessor: "student",
  },
  {
    header: "Score",
    accessor: "score",
  },
  {
    header: "Teacher",
    accessor: "teacher",
    className: "hidden md:table-cell",
  },
  {
    header: "Class",
    accessor: "class",
    className: "hidden md:table-cell",
  },
  {
    header: "Date",
    accessor: "date",
    className: "hidden md:table-cell",
  },
  ...(role === "admin" || role === "teacher"
    ? [
        {
          header: "Actions",
          accessor: "action",
        },
      ]
    : []),
];

const renderRow = (item: ResultList) => (
  <tr
    key={item.id}
    className="border-b border-slate-100 text-sm transition-colors duration-200 hover:bg-slate-50"
  >
    <td className="flex items-center gap-4 p-4">{item.title}</td>
    <td>{item.studentName + " " + item.studentSurname}</td>
    <td>{item.score}</td>
    <td className="hidden md:table-cell">
      {item.teacherName + " " + item.teacherSurname}
    </td>
    <td className="hidden md:table-cell">{item.className}</td>
    <td className="hidden md:table-cell">
      {dateFormat.format(item.startTime)}
    </td>
    <td>
      <div className="flex items-center gap-2">
        {(role === "admin" || role === "teacher") && (
          <>
            <FormContainer table="result" type="update" data={item} />
            <FormContainer table="result" type="delete" id={item.id} />
          </>
        )}
      </div>
    </td>
  </tr>
);

  const { page, studentId, search } = await searchParams;
  const requested = Number(page);
  const p = Number.isInteger(requested) && requested > 0 && requested <= 2147483647 / ITEM_PER_PAGE
    ? requested : 1;
  const results = await resultPage({ userId, role, page: p, studentId, search });
  if (!results) notFound();
  const { data, count } = results;

  return (
    <div className="mx-3 mt-0 flex-1 pb-5 sm:mx-5">
      {/* TOP */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <PageHeading title="Results" description="Review student assessment results." />
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <TableSearch />
          <div className="flex items-center gap-4 self-end">
            <button aria-label="Filter results" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white transition-colors duration-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200">
              <Image src="/filter.png" alt="" width={14} height={14} />
            </button>
            <button aria-label="Sort results" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white transition-colors duration-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200">
              <Image src="/sort.png" alt="" width={14} height={14} />
            </button>
            {(role === "admin" || role === "teacher") && (
              <FormContainer table="result" type="create" />
            )}
          </div>
        </div>
      </div>
      {/* LIST */}
      <Table columns={columns} renderRow={renderRow} data={data} />
      {/* PAGINATION */}
      <Pagination page={p} count={count} />
    </div>
  );
};

export default ResultListPage;