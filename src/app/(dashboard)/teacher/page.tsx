import Announcements from "@/components/Announcements";
import BigCalendarContainer from "@/components/BigCalendarContainer";
import PageHeading from "@/components/PageHeading";
import { auth } from "@clerk/nextjs/server";

const TeacherPage = async () => {
  const { userId } = await auth();
  return (
    <div className="flex-1 space-y-5 p-4 sm:p-5">
      <PageHeading title="Teacher dashboard" description="Your teaching schedule and school updates." />
      <div className="flex flex-col gap-5 xl:flex-row">
      {/* LEFT */}
      <div className="w-full xl:w-2/3">
        <div className="h-full rounded-md border border-[#E7E5E4] bg-white p-4">
          <h1 className="text-xl font-semibold text-slate-900">Schedule</h1>
          <BigCalendarContainer type="teacherId" id={userId!} />
        </div>
      </div>
      {/* RIGHT */}
      <div className="flex w-full flex-col gap-5 xl:w-1/3">
        <Announcements />
      </div>
      </div>
    </div>
  );
};

export default TeacherPage;