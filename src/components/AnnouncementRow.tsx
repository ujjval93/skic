"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { Announcement, Class } from "@prisma/client";
import type { ReactNode } from "react";

type AnnouncementItem = Announcement & { class: Class | null };

const AnnouncementRow = ({
  item,
  actions,
}: {
  item: AnnouncementItem;
  actions?: ReactNode;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <tr
        onClick={() => setOpen(true)}
        className="cursor-pointer border-b border-[#F0EEEB] text-sm transition-colors duration-150 hover:bg-[#FAFAF9]"
      >
        <td className="px-4 py-3">
          <p className="font-medium text-[#1C1917]">{item.title}</p>
          <p className="mt-0.5 line-clamp-1 max-w-xs text-xs text-[#78716C]">
            {item.description}
          </p>
        </td>
        <td className="px-4 py-3">
          <span className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-medium ${item.class ? "border-blue-200 bg-blue-50 text-blue-800" : "border-[#E7E5E4] bg-[#FAFAF9] text-[#57534E]"}`}>
            {item.class?.name ?? "All Classes"}
          </span>
        </td>
        <td className="hidden px-4 py-3 text-[#78716C] md:table-cell">
          {new Intl.DateTimeFormat("en-US").format(item.date)}
        </td>
        {actions && (
          <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2">{actions}</div>
          </td>
        )}
      </tr>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/30 p-4"
            onClick={() => setOpen(false)}
          >
            <div
              className="relative w-full max-w-lg rounded-lg border border-[#E7E5E4] bg-white p-5 shadow-lg sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(false)}
                type="button"
                aria-label="Close announcement"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-[#F7F6F2] text-slate-600 transition-colors hover:bg-[#E7E5E4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200"
              >
                ✕
              </button>

              <span className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-medium ${item.class ? "border-blue-200 bg-blue-50 text-blue-800" : "border-[#E7E5E4] bg-[#FAFAF9] text-[#57534E]"}`}>
                {item.class?.name ?? "All Classes"}
              </span>

              <h2 className="mt-3 text-xl font-bold text-[#1C1917]">
                {item.title}
              </h2>

              <p className="mt-1 text-xs text-[#78716C]">
                {new Intl.DateTimeFormat("en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }).format(item.date)}
              </p>

              <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#57534E]">
                {item.description}
              </p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default AnnouncementRow;