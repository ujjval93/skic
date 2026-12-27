import prisma from "@/lib/prisma";
import Image from "next/image";

const UserCard = async ({
  type,
}: {
  type: "admin" | "teacher" | "student" | "parent";
}) => {
  const modelMap: Record<typeof type, { count(): Promise<number> }> = {
    admin: prisma.admin,
    teacher: prisma.teacher,
    student: prisma.student,
    parent: prisma.parent,
  };

  const data = await modelMap[type].count();

  return (
    <div className="min-w-32.5 flex-1 rounded-md border border-[#E7E5E4] bg-white p-4">
      <div className="flex justify-between items-center">
        <span className="rounded-sm bg-[#F7F6F2] px-2 py-1 text-[10px] font-medium text-[#78716C]">
          Current
        </span>
        <Image src="/more.png" alt="" width={20} height={20} />
      </div>
      <h2 className="my-4 text-2xl font-bold text-[#1C1917]">{data}</h2>
      <p className="text-[13px] font-medium capitalize text-[#78716C]">{type}s</p>
    </div>
  );
};

export default UserCard;