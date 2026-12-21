type NewsSectionProps = {
  announcements: {
    id: number;
    title: string;
    description: string;
    date: Date;
  }[];
};

const NewsSection = ({ announcements }: NewsSectionProps) => {
  return (
    <section
      id="news"
      className="bg-[#F7F8FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <h2 className="font-(--font-glory) text-4xl tracking-[-0.8px] text-[#132D52] sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
            News & Announcements
          </h2>

          <p className="mt-5 text-lg leading-8 text-[#526B8D] sm:text-xl">
            Stay updated with the latest news, notices and important
            announcements from SKIC.
          </p>
        </div>

        {announcements.length === 0 ? (
          <div className="rounded-xl border border-[#E3E0D9] bg-white px-6 py-12 text-center">
            <p className="text-sm text-[#78716C]">
              No announcements yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {announcements.map((announcement) => {
              const date = new Date(announcement.date);

              const day = date.toLocaleDateString("en-GB", {
                day: "2-digit",
              });

              const month = date.toLocaleDateString("en-GB", {
                month: "short",
              });

              const year = date.toLocaleDateString("en-GB", {
                year: "numeric",
              });

              return (
                <article
                  key={announcement.id}
                  className="flex min-h-47.5 gap-5 rounded-xl border border-[#E3E0D9] bg-white p-5 transition-colors duration-200 hover:border-[#C9C3B8]"
                >
                  {/* Date */}
                  <div className="flex h-20.5 w-18 shrink-0 flex-col items-center justify-center rounded-lg bg-[#132D52] text-center">
                    <span className="text-2xl font-semibold leading-none text-[#E8A900]">
                      {day}
                    </span>

                    <span className="mt-1 text-[11px] font-medium uppercase tracking-wide text-white">
                      {month}
                    </span>

                    <span className="text-[10px] text-white/75">
                      {year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-6 text-[#102B50]">
                      {announcement.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-[15px] leading-6 text-[#526B8D]">
                      {announcement.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsSection;