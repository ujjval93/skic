import { Trophy } from "lucide-react";
import PublicProfile, { publishedToppers } from "./PublicProfile";

export default function ResultSection() {
  const toppers = publishedToppers().sort(
    (a, b) => b.year - a.year || a.rank - b.rank,
  );
  return (
    <section id="toppers" className="people">
      <div>
        <p className="kicker">Board results</p>
        <h2>Student toppers</h2>
        <div className="honour-list">
          {[10, 12].map((grade) => {
            const students = toppers.filter(
              (student) => student.grade === grade,
            );
            return (
              <article className="honours" key={grade}>
                <h3>
                  <Trophy size={22} aria-hidden="true" /> Class {grade}
                </h3>
                {!students.length && (
                  <p>Results will appear here once published.</p>
                )}
                {students.map(({ name, photo, year, rank, percentage }, i) => (
                  <div className="award" key={i}>
                    <PublicProfile
                      name={name}
                      photo={photo}
                      detail={`${year} · Rank ${rank}`}
                    />
                    <strong>{percentage}%</strong>
                  </div>
                ))}
              </article>
            );
          })}
        </div>
        <a href="/list/results" className="more-link">
          View results in the school portal →
        </a>
      </div>
    </section>
  );
}
