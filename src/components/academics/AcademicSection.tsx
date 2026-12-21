const programs = [
  {
    title: "Science & Technology",
    description: "State-of-the-art labs and a dedicated STEM curriculum.",
  },
  {
    title: "Arts & Humanities",
    description: "Visual arts, music, and creative writing programs.",
  },
  {
    title: "Athletics & Sports",
    description: "Multiple sports teams and modern facilities.",
  },
  {
    title: "Global Exchange",
    description: "Exchange programs with partner schools nationwide.",
  },
];

export default function AcademicSection() {
  return (
    <section id="academics" className="wash">
      <div className="frame block-space">
        <p className="kicker">Academics</p>
        <h2>Academic programs</h2>
        <div className="programs">
          {programs.map(({ title, description }, index) => (
            <article key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
