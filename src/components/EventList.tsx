import prisma from "@/lib/prisma";

const EventList = async ({ dateParam }: { dateParam: string | undefined }) => {
  const date = dateParam ? new Date(dateParam) : new Date();

  const data = await prisma.event.findMany({
    where: {
      startTime: {
        gte: new Date(date.setHours(0, 0, 0, 0)),
        lte: new Date(date.setHours(23, 59, 59, 999)),
      },
    },
  });

  return data.length ? data.map((event) => (
    <div
      className="rounded-md border border-[#E7E5E4] bg-[#FAFAF9] p-4"
      key={event.id}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-[#1C1917]">{event.title}</h2>
        <span className="text-xs text-[#78716C]">
          {event.startTime.toLocaleTimeString("en-UK", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}
        </span>
      </div>
      <p className="mt-2 text-sm text-[#57534E]">{event.description}</p>
    </div>
  )) : (
    <p className="rounded-md border border-[#E7E5E4] bg-[#FAFAF9] p-4 text-sm text-[#78716C]">
      No events scheduled for this day.
    </p>
  );
};

export default EventList;