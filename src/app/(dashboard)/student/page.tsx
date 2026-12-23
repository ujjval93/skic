import Announcements from "@/components/Announcements";
import BigCalendarContainer from "@/components/BigCalendarContainer";
import EventCalendar from "@/components/EventCalendar";
import PageHeading from "@/components/PageHeading";
import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

const StudentPage = async () => {
  const { userId } = await auth();

  if (!userId) return null;
  const student = await prisma.student.findUnique({
    where: { id: userId },
    select: { class: { select: { id: true, name: true } } },
  });
  const classItem = student?.class;

  return (
    <div className="space-y-5 p-4 sm:p-5">
      <PageHeading title="Student dashboard" description="Your schedule and school updates." />
      <div className="flex flex-col gap-5 xl:flex-row">
      {/* LEFT */}
      <div className="w-full xl:w-2/3">
        <div className="h-full rounded-md border border-[#E7E5E4] bg-white p-4">
          {classItem ? (
            <>
              <h1 className="text-xl font-semibold text-slate-900">
                Schedule ({classItem.name})
              </h1>
              <BigCalendarContainer type="classId" id={classItem.id} />
            </>
          ) : (
            <>
              <h1 className="text-xl font-semibold text-slate-900">Schedule</h1>
              <p className="mt-2 text-sm text-slate-500">
                No class has been assigned to this account yet.
              </p>
            </>
          )}
        </div>
      </div>
      {/* RIGHT */}
      <div className="flex w-full flex-col gap-5 xl:w-1/3">
        <EventCalendar />
        <Announcements />
      </div>
      </div>
    </div>
  );
};

export default StudentPage;