import { Sprout, BookOpen, Microscope, GraduationCap } from "lucide-react";
const stages = [
  [
    Sprout,
    "LKG & UKG",
    "Early years",
    "Stories, play and conversation help children build vocabulary and confidence.",
  ],
  [
    BookOpen,
    "Classes 1–5",
    "Primary",
    "Reading, writing and number skills form the base for independent learning.",
  ],
  [
    Microscope,
    "Classes 6–8",
    "Middle school",
    "Students explore science, mathematics, languages and social studies in more depth.",
  ],
  [
    GraduationCap,
    "Classes 9–12",
    "High school & intermediate",
    "Subject study and revision prepare students for Class 10 and 12 board exams.",
  ],
] as const;
export default function AcademicSection() {
  return (
    <section id="academics" className="wash">
      <div className="frame block-space">
        <p className="kicker">Academics</p>
        <div className="section-title">
          <h2>From LKG to Class 12</h2>
          <a href="#admissions">How to apply →</a>
        </div>
        <div className="programs">
          {stages.map(([Icon, grade, title, description]) => (
            <article key={grade}>
              <Icon size={30} aria-hidden="true" />
              <span>{grade}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className="subjects">
          Science &amp; technology · Arts &amp; humanities · Athletics &amp;
          sports · Global exchange
        </p>
      </div>
    </section>
  );
}
