import PublicProfile, { publishedTeachers } from "./PublicProfile";

export default function TeacherSection() {
  const teachers = publishedTeachers();
  return (
    <section id="teachers" className="people">
      <p className="kicker">Faculty</p>
      <h2>Our teachers</h2>
      <div className="faculty-list">
        <PublicProfile name="Arti Yadav" detail="Principal" />
        {teachers.map(({ name, photo, subject }, i) => (
          <PublicProfile key={i} name={name} photo={photo} detail={subject} />
        ))}
      </div>
      <a className="more-link" href="#contact">
        Contact the school office →
      </a>
    </section>
  );
}
