const Loading = () => {
  return (
    <div className="mx-3 mt-0 animate-pulse pb-5 sm:mx-5">
      <div className="overflow-hidden rounded-md border border-[#E7E5E4] bg-white">
        <div className="flex gap-4 bg-[#FAFAF9] p-5 sm:gap-8 sm:p-6">
          <div className="h-5 w-1/6 animate-pulse rounded-sm bg-stone-200"></div>
          <div className="h-5 w-2/6 animate-pulse rounded-sm bg-stone-200"></div>
          <div className="h-5 w-1/6 animate-pulse rounded-sm bg-stone-200"></div>
          <div className="h-5 w-1/6 animate-pulse rounded-sm bg-stone-200"></div>
        </div>
        <div className="p-4">
          {[...Array(10)].map((_, index) => (
            <div
              key={index}
              className="mb-4 mt-4 flex items-center justify-between gap-4 border-b border-[#F0EEEB] py-2"
            >
              <div className="h-8 w-1/6 animate-pulse rounded-sm bg-stone-200"></div>
              <div className="h-8 w-2/6 animate-pulse rounded-sm bg-stone-200"></div>
              <div className="h-8 w-1/6 animate-pulse rounded-sm bg-stone-200"></div>
              <div className="h-8 w-1/6 animate-pulse rounded-sm bg-stone-200"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loading;