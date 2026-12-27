import Image from "next/image";
import EventCalendar from "./EventCalendar";
import EventList from "./EventList";

const EventCalendarContainer = async ({
  searchParams,
}: {
  searchParams: Promise<{ [keys: string]: string | undefined }>;
}) => {
  const { date } = await searchParams;
  return (
    <div className="rounded-md border border-[#E7E5E4] bg-white p-4">
      <EventCalendar filterEvents />
      <div className="flex items-center justify-between">
        <h2 className="my-4 text-base font-semibold text-[#1C1917]">Events</h2>
        <Image src="/moreDark.png" alt="" width={20} height={20} />
      </div>
      <div className="flex flex-col gap-4">
        <EventList dateParam={date} />
      </div>
    </div>
  );
};

export default EventCalendarContainer;