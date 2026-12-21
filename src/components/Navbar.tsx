import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import Image from "next/image";
import Link from "next/link";
import Menu from "./Menu";
import MobileSidebar from "./MobileSidebar";
import AnnouncementBell from "./AnnouncementBell";

const Navbar = async () => {
  const user = await currentUser();
  const role = user?.publicMetadata?.role as string;

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#E7E5E4] bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <MobileSidebar>
          <Menu mobile/>
        </MobileSidebar>

        <Link
          href="/"
          className="flex items-center gap-2 lg:hidden"
        >
          <Image
            src="/school-logo.png"
            alt="Logo"
            width={28}
            height={28}
          />

          <span className="hidden text-sm font-semibold text-slate-900 sm:block">
            Shri Krishna Inter College
          </span>
        </Link>

        <div className="hidden h-10 items-center gap-2 rounded-md border border-[#E7E5E4] bg-[#FAFAF9] px-3 transition-colors focus-within:border-blue-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 md:flex">
          <Image
            src="/search.png"
            alt="Search"
            width={15}
            height={15}
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-40 bg-transparent p-2 text-[13px] text-[#1C1917] outline-none placeholder:text-[#78716C] sm:w-52"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <Link
          href="/list/messages"
          className="relative flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-150 hover:bg-[#F7F6F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200"
          aria-label="Messages"
        >
          <Image
            src="/message.png"
            alt="Messages"
            width={20}
            height={20}
          />
        </Link>

        <AnnouncementBell />

        <div className="hidden flex-col sm:flex">
          <span className="text-[13px] font-medium leading-4 text-[#1C1917]">
            {user?.firstName || user?.username || "Admin"}
          </span>

          <span className="text-right text-[11px] capitalize text-[#78716C]">
            {role}
          </span>
        </div>

        <UserButton />
      </div>
    </header>
  );
};

export default Navbar;