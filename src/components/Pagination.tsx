"use client";

import { ITEM_PER_PAGE } from "@/lib/settings";
import { pageWindow } from "../lib/pageWindow";
import { useRouter } from "next/navigation";

const Pagination = ({ page, count }: { page: number; count: number }) => {
  const router = useRouter();

  const hasPrev = ITEM_PER_PAGE * (page - 1) > 0;
  const hasNext = ITEM_PER_PAGE * (page - 1) + ITEM_PER_PAGE < count;

  const changePage = (newPage: number) => {
    const params = new URLSearchParams(window.location.search);
    params.set("page", newPage.toString());
    router.push(`${window.location.pathname}?${params}`);
  };
  return (
    <div className="flex items-center justify-between gap-2 px-1 py-4 text-sm text-[#78716C]">
      <button
        disabled={!hasPrev}
        className="h-9 rounded-md border border-[#E7E5E4] bg-white px-1 text-[13px] font-medium text-[#57534E] transition-colors duration-150 hover:bg-[#FAFAF9] disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"
        onClick={() => {
          changePage(page - 1);
        }}
      >
        Prev
      </button>
      <span className="md:hidden" aria-live="polite">
        {page} / {Math.max(1, Math.ceil(count / ITEM_PER_PAGE))}
      </span>
      <div className="hidden items-center gap-1 text-sm md:flex">
        {pageWindow(page, Math.ceil(count / ITEM_PER_PAGE)).map((pageIndex, index) => {
            if (pageIndex === null) return <span key={"gap-" + index}>…</span>;
            return (
              <button
                key={pageIndex}
                aria-current={page === pageIndex ? "page" : undefined}
                className={`flex h-9 min-w-7 sm:min-w-9 items-center justify-center rounded-md border px-2 text-[13px] font-medium transition-colors duration-150 ${
                  page === pageIndex
                    ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                    : "border-transparent text-[#57534E] hover:border-[#E7E5E4] hover:bg-[#FAFAF9]"
                }`}
                onClick={() => {
                  changePage(pageIndex);
                }}
              >
                {pageIndex}
              </button>
            );
          })}
      </div>
      <button
        className="h-9 rounded-md border border-[#E7E5E4] bg-white px-1 text-[13px] font-medium text-[#57534E] transition-colors duration-150 hover:bg-[#FAFAF9] disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"
        disabled={!hasNext}
        onClick={() => {
          changePage(page + 1);
        }}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;