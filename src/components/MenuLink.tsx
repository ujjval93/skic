"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const MenuLink = ({
  href,
  icon,
  label,
  mobile = false,
}: {
  href: string;
  icon: string;
  label: string;
  mobile?: boolean;
}) => {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      prefetch={false}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-md border-l-2 px-3 py-2.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200 ${
        active
          ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1E3A8A]"
          : "border-transparent text-[#57534E] hover:bg-[#F7F6F2] hover:text-[#1C1917]"
      } ${mobile ? "w-full" : "justify-center lg:justify-start"}`}
    >
      <Image
        src={icon}
        alt=""
        width={20}
        height={20}
        className={`h-5 w-5 shrink-0 object-contain ${
          active ? "opacity-100" : "opacity-75"
        }`}
      />
      <span className={mobile ? "block" : "hidden lg:block"}>{label}</span>
    </Link>
  );
};

export default MenuLink;