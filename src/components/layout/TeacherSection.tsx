import { z } from "zod";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import FacultyDirectory from "./FacultyDirectory";
import Image from "next/image";
import { UserRound } from "lucide-react";
import { publishedTeachers, publishedFounders } from "./PublicProfile";

type Person = {
  name: string;
  photo?: string;
  frame?: [number, number, number];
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

const localRoster = z.array(z.object({
  name: z.string().trim().min(1),
  qualification: z.string().trim(),
  file: z.string().regex(/^staff-\d+\.(webp|jpe?g|png)$/i),
  // Width, left and top as percentages of the 3:4 card.
  frame: z.tuple([z.number().min(100).max(300), z.number(), z.number()]).optional(),
}));

function localStaff(): Person[] {
  if (!preview) return [];
  const dir = join(process.cwd(), "public", "faculty-local");
  const roster = join(dir, "staff.json");
  if (!existsSync(roster)) return [];
  try {
    return localRoster.parse(JSON.parse(readFileSync(roster, "utf8"))).map(
      ({ file, ...person }) => ({
        ...person,
        photo: existsSync(join(dir, file)) ? "/faculty-local/" + file : undefined,
      })
    );
  } catch {
    console.warn("Check faculty-local/staff.json");
    return [];
  }
}

export default function TeacherSection({ managed = [] }: { managed?: Person[] } = {}) {
  const key = (p: Person) => p.name.trim().toLowerCase();
  const managedNames = new Set(managed.map(key));
  const manual = [...publishedTeachers(), ...localStaff()].filter(p => !managedNames.has(key(p)));
  const teachers: Person[] = [...managed, ...manual];
  const principal = teachers.find(p => p.designation?.toLowerCase() === "principal") ??
    teachers.find(p => key(p) === "arti yadav");
  const faculty = teachers.filter(p => p !== principal);
  const portraits: Person[] = [];
  if (preview) {
    for (let index = 1; index <= 7; index++) {
      const id = String(index).padStart(2, "0");
      const photo = "/faculty-local/" + id + ".webp";
      if (existsSync(join(process.cwd(), "public", photo))) {
        portraits.push({ name: "Photo " + id, photo });
      }
    }
  }
  return (
    <FacultyDirectory
      principal={{ name: "Arti Yadav", ...principal, designation: "Principal" }}
      teachers={[...faculty, ...portraits]}
      demo={portraits.length > 0}
    />
  );
}
