"use client";

import { useUser } from "@clerk/nextjs";

export default function AccountLabel() {
  const { user } = useUser();
  const role = user?.publicMetadata.role;
  return (
    <div className="hidden flex-col sm:flex">
      <span className="text-[13px] font-medium leading-4 text-[#1C1917]">
        {user?.firstName || user?.username}
      </span>
      <span className="text-right text-[11px] capitalize text-[#78716C]">
        {typeof role === "string" ? role : ""}
      </span>
    </div>
  );
}
