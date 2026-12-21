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
    <section id="news" className="frame block-space">
      <p className="kicker">Notice board</p>
      <h2>News &amp; announcements</h2>
      {announcements.length === 0 && <p>No school announcements yet.</p>}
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
      <a href="/list/results" className="inline-block mt-6 underline">
        View results in the school portal →
      </a>
    </section>
  );
}
