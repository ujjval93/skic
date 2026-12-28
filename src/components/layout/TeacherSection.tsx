import FacultyDirectory from "./FacultyDirectory";
import Image from "next/image";
import { UserRound } from "lucide-react";
import { publishedTeachers, publishedFounders } from "./PublicProfile";

type Person = {
  name: string;
  photo?: string;
  designation?: string;
  subject?: string;
  qualification?: string;
  contribution?: string;
  years?: string;
};

function Portrait({ person }: { person: Person }) {
  return (
    <article className="school-person">
      <div className="portrait">
        {person.photo ? (
          <Image src={person.photo} alt={person.name} width={480} height={640} />
        ) : (
          <div className="portrait-empty" aria-hidden="true">
            <UserRound size={88} strokeWidth={0.9} />
            <span>Photo awaited</span>
          </div>
        )}
      </div>
      <div className="portrait-caption">
        {person.designation && <p className="person-role">{person.designation}</p>}
        <h3>{person.name}</h3>
          {person.years && <small>{person.years}</small>}
          {person.contribution && <p>{person.contribution}</p>}
      </div>
    </article>
  );
}

const preview = process.env.NODE_ENV === "development";

export function FounderSection() {
  const founders: Person[] = publishedFounders();
  if (!founders.length && preview) {
    for (const i of [1, 2, 3]) founders.push({
      name: "नाम " + i, designation: "प्रेरणास्रोत", contribution: "विद्यालय में योगदान का विवरण यहाँ आएगा।"
    });
  }
  if (!founders.length) return null;
  return (
    <section id="founders" aria-labelledby="legacy-title">
      <div className="frame block-space">
        <p className="kicker">Our founders &amp; legacy</p>
        <h2 id="legacy-title" lang="hi">हमारे संस्थापक एवं प्रेरणास्रोत</h2>
        <div className="portrait-grid">
          {founders.map((person, i) => <Portrait key={i} person={person} />)}
        </div>
      </div>
    </section>
  );
}

export default function TeacherSection() {
  const teachers: Person[] = publishedTeachers();
  const principal = teachers.find(p => p.name.toLowerCase() === "arti yadav");
  const faculty = teachers.filter(p => p !== principal);
  const demo = preview && !faculty.length;
  if (demo) {
    const subjects = ["Mathematics", "English", "Science", "Hindi", "Social Science", "Computer Science"];
    subjects.forEach((subject, i) => faculty.push({
      name: "Teacher " + (i + 1), subject, designation: "Sample profile",
      qualification: ["M.Sc., B.Ed.", "M.A., B.Ed.", "M.Sc., B.Ed.", "M.A., B.Ed.", "M.A., B.Ed.", "MCA"][i]
    }));
  }
  return (
    <FacultyDirectory
      principal={{ name: "Arti Yadav", ...principal, designation: "Principal" }}
      teachers={faculty}
      demo={demo}
    />
  );
}
