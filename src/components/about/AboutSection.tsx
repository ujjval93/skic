import Image from "next/image";
import AffiliationSection from "../layout/AffiliationSection";

export default function AboutSection() {
  return (
    <section id="about" className="frame block-space pair">
      <figure className="school-photo">
        <Image
          src="/school-img04.jpeg"
          alt="Students in a classroom at Shri Krishna Inter College"
          fill
          sizes="(max-width: 800px) 90vw, 560px"
        />
        <figcaption>Inside our classrooms</figcaption>
      </figure>
      <div>
        <p className="kicker">About our school</p>
        <h2>Shri Krishna Inter College</h2>
        <p>
          In Purabahoriya, Gaddopur, children can study in Hindi or English from
          LKG through Class 12. Our teachers encourage students to ask
          questions, work together and explore their interests beyond the
          classroom.
        </p>
        <AffiliationSection />
      </div>
    </section>
  );
}
