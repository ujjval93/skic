import prisma from "@/lib/prisma";

const StudentAttendanceCard = async ({ id }: { id: string }) => {
  const attendance = await prisma.attendance.groupBy({
    by: ["present"],
    _count: true,
    where: {
      studentId: id,
      lessonId: null,
      date: {
        gte: new Date(new Date().getFullYear(), 0, 1),
      },
    },
  });

  const totalDays = attendance.reduce((total, row) => total + row._count, 0);
  const presentDays = attendance.find(row => row.present)?._count ?? 0;
  const percentage = totalDays ? Math.round((presentDays / totalDays) * 100) : "-";
  return (
    <div className="">
      <h1 className="text-xl font-semibold text-slate-900">{percentage}%</h1>
      <span className="text-sm text-slate-500">Attendance</span>
    </div>
  );
};

export default StudentAttendanceCard;