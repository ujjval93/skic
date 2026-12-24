import { todayIST } from "@/lib/today";
import Image from "next/image";
import AttendanceChart from "./AttendanceChart";
import prisma from "@/lib/prisma";

const AttendanceChartContainer = async () => {
  // Daily marks store the school calendar date at UTC midnight.
  const monday = new Date(todayIST());
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
  const saturday = new Date(monday);
  saturday.setUTCDate(saturday.getUTCDate() + 5);
  const rows = await prisma.attendance.groupBy({
    by: ["date", "present"],
    where: { date: { gte: monday, lt: saturday }, lessonId: null },
    _count: true,
  });
  const data = ["Mon", "Tue", "Wed", "Thu", "Fri"].map(name => ({
    name, present: 0, absent: 0,
  }));
  for (const row of rows) {
    const day = data[row.date.getUTCDay() - 1];
    day[row.present ? "present" : "absent"] += row._count;
  }

  return (
    <div className="h-full rounded-md border border-[#E7E5E4] bg-white p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-base font-semibold text-[#1C1917]">Attendance</h2>
        <Image src="/moreDark.png" alt="" width={20} height={20} />
      </div>
      <AttendanceChart data={data}/>
    </div>
  );
};

export default AttendanceChartContainer;