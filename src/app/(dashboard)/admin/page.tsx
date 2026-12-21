import Announcements from "@/components/Announcements";
import AttendanceChartContainer from "@/components/AttendanceChartContainer";
import CountChartContainer from "@/components/CountChartContainer";
import EventCalendarContainer from "@/components/EventCalendarContainer";
import FinanceChart from "@/components/FinanceChart";
import UserCard from "@/components/UserCard";

const AdminPage = ({
  searchParams,
}: {
  searchParams: { [keys: string]: string | undefined };
}) => {
  return (
    <div className="space-y-5 p-4 sm:p-5">
      <header className="border-b border-[#E7E5E4] pb-4">
        <h1 className="text-2xl font-bold text-[#1C1917]">School overview</h1>
        <p className="mt-1 text-[13px] text-[#78716C]">
          Enrollment, attendance, and school activity at a glance.
        </p>
      </header>
      <div className="flex flex-col gap-5 lg:flex-row">
      {/* LEFT */}
      <div className="flex min-w-0 w-full flex-col gap-5 lg:w-2/3">
        {/* USER CARDS */}
        <div className="flex flex-wrap justify-between gap-3">
          <UserCard type="admin" />
          <UserCard type="teacher" />
          <UserCard type="student" />
          <UserCard type="parent" />
        </div>
        {/* MIDDLE CHARTS */}
        <div className="flex flex-col gap-4 lg:flex-row">
          {/* COUNT CHART */}
          <div className="h-112.5 w-full min-w-0 lg:w-1/3">
            <CountChartContainer />
          </div>
          {/* ATTENDANCE CHART */}
          <div className="h-112.5 w-full min-w-0 lg:w-2/3">
            <AttendanceChartContainer />
          </div>
        </div>
        {/* BOTTOM CHART */}
        <div className="h-125 w-full min-w-0">
          <FinanceChart />
        </div>
      </div>
      {/* RIGHT */}
      <div className="flex w-full min-w-0 flex-col gap-5 lg:w-1/3">
        <EventCalendarContainer searchParams={searchParams}/>
        <Announcements />
      </div>
      </div>
    </div>
  );
};

export default AdminPage;