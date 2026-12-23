import { Trophy } from "lucide-react";
import PublicProfile, { publishedToppers } from "./PublicProfile";

export default function ResultSection() {
  const toppers = publishedToppers().sort((a,b) => b.year - a.year || a.rank - b.rank);
  return (
    <section id="toppers" className="wash">
      <div className="frame block-space">
        <p className="kicker">Board results</p>
        <h2>Student toppers</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[10, 12].map(grade => {
            const students = toppers.filter(student => student.grade === grade);
            return (
              <article className="honours" key={grade}>
                <h3><Trophy size={22} aria-hidden="true" /> Class {grade}</h3>
                {!students.length && <p>Topper list awaiting publication.</p>}
                {students.map(({ name, photo, year, rank, percentage }, i) => (
                  <div className="award" key={i}>
                    <PublicProfile name={name} photo={photo} detail={`${year} · Rank ${rank}`} />
                    <strong>{percentage}%</strong>
                  </div>
                ))}
              </article>
            );
          })}
        </div>
        <a href="/list/results" className="inline-block mt-6 underline">
          View results in the school portal →
        </a>
      </div>
    </section>
  );
}
