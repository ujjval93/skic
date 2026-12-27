type NewsSectionProps = {
  announcements: {
    id: number;
    title: string;
    description: string;
    date: Date;
  }[];
};

export default function NewsSection({ announcements }: NewsSectionProps) {
  return (
    <section id="news" className="notices">
      <p className="kicker">School updates</p>
      <h2>Notice board</h2>
      {announcements.length === 0 && (
        <p className="empty-news">
          No new notices. For admission dates or class enquiries,{" "}
          <a href="#contact">ask the school office</a>.
        </p>
      )}
      {announcements.map(({ id, title, date, description }) => (
        <details key={id}>
          <summary>
            <time dateTime={date.toISOString()}>
              {date.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "Asia/Kolkata",
              })}
            </time>
            {title}
          </summary>
          <p className="whitespace-pre-line pt-3">{description}</p>
        </details>
      ))}
    </section>
  );
}
