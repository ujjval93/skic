"use client";

import { useClerk } from "@clerk/nextjs";
import Image from "next/image";

const LogoutButton = ({
  icon,
  label,
  mobile = false,
}: {
  icon: string;
  label: string;
  mobile?: boolean;
}) => {
  const { signOut } = useClerk();

  return (
    <button
      onClick={() => signOut({ redirectUrl: "/sign-in" })}
      className="flex w-full items-center justify-center gap-3 rounded-md border-l-2 border-transparent px-3 py-2.5 text-[13px] font-medium text-[#57534E] transition-colors duration-150 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-200 lg:justify-start"
    >
      <Image src={icon} alt="" width={20} height={20} />
      <span className={mobile ? "block" : "hidden lg:block"}>{label}</span>
    </button>
  );
};

export default LogoutButton;