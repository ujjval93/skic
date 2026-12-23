import Announcements from "@/components/Announcements";
import BigCalendarContainer from "@/components/BigCalendarContainer";
import PageHeading from "@/components/PageHeading";
import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";


const ParentPage = async () => {
  const { userId } = await auth();
  if (!userId) return null;
  
  const students = await prisma.student.findMany({
    select: { id: true, name: true, surname: true, classId: true },
    where: {
      parentId: userId,
    },
  });

  return (
    <div className="flex-1 space-y-5 p-4 sm:p-5">
      <PageHeading title="Parent dashboard" description="Your students’ schedules and school updates." />
      <div className="flex flex-col gap-5 xl:flex-row">
      {/* LEFT */}
      <div className="">
        {students.map((student) => (
          <div className="w-full xl:w-2/3" key={student.id}>
            <div className="h-full rounded-md border border-[#E7E5E4] bg-white p-4">
              <h1 className="text-xl font-semibold text-slate-900">
                Schedule ({student.name + " " + student.surname})
              </h1>
              <BigCalendarContainer type="classId" id={student.classId} />
            </div>
          </div>
        ))}
      </div>
      {/* RIGHT */}
      <div className="flex w-full flex-col gap-5 xl:w-1/3">
        <Announcements />
      </div>
      </div>
    </div>
  );
};

export default ParentPage;