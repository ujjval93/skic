import PublicProfile, { publishedTeachers } from "./PublicProfile";

export default function TeacherSection() {
  const teachers = publishedTeachers();
  return (
    <section id="teachers" className="frame block-space">
      <p className="kicker">Faculty</p>
      <h2>Meet our teachers</h2>
      <div className="faculty-list">
        <PublicProfile name="Arti Yadav" detail="Principal" />
        {teachers.map(({ name, photo, subject }, i) => (
          <PublicProfile key={i} name={name} photo={photo} detail={subject} />
        ))}
      </div>
      {!teachers.length && <p className="mt-4">Subject teacher profiles have yet to be published.</p>}
    </section>
  );
}
