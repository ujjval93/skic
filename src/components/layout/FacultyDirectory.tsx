"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, GraduationCap, Search, X } from "lucide-react";

type Teacher = {
  name: string;
  subject?: string;
  designation?: string;
  qualification?: string;
  photo?: string;
};

function Photo({ teacher }: { teacher: Teacher }) {
  const initials = teacher.name.split(/\s+/).slice(0, 2).map(word => word[0]).join("");
  return (
    <div className="faculty-photo">
      {teacher.photo ? (
        <Image src={teacher.photo} width={450} height={600} alt={teacher.name} />
      ) : <span aria-hidden="true">{initials.toUpperCase()}</span>}
    </div>
  );
}

export default function FacultyDirectory({ principal, teachers, demo }: {
  principal: Teacher;
  teachers: Teacher[];
  demo: boolean;
}) {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("");
  const subjects = Array.from(new Set(teachers.map(t => t.subject).filter((s): s is string => !!s))).sort();
  const filtered = teachers.filter(t =>
    (!subject || t.subject === subject) &&
    [t.name, t.subject, t.qualification, t.designation].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  function reset() {
    setQuery("");
    setSubject("");
  }

  return (
    <section id="teachers" className="frame block-space" aria-labelledby="faculty-title">
      <p className="kicker">Faculty</p>
      <h2 id="faculty-title">Our teachers</h2>
      <article className="principal-panel">
        <Photo teacher={principal} />
        <div>
          <p className="principal-label">Principal</p>
          <h3>{principal.name}</h3>
          {principal.qualification && <p>{principal.qualification}</p>}
          {principal.subject && <p>{principal.subject}</p>}
          <a href="#contact">Contact school office <ArrowUpRight size={16} /></a>
        </div>
      </article>
      {teachers.length > 0 && <>
        {demo && <p className="faculty-demo">Local preview · Sample teachers and qualifications</p>}
        <div className="faculty-tools">
          <label>
            <Search size={19} />
            <input type="search" aria-label="Search teachers" placeholder="Search by name or subject"
              value={query} onChange={e => setQuery(e.target.value)} />
          </label>
          <select aria-label="Filter by subject" value={subject} onChange={e => setSubject(e.target.value)}>
            <option value="">All subjects</option>
            {subjects.map(s => <option key={s}>{s}</option>)}
          </select>
          <span role="status">{filtered.length} {filtered.length === 1 ? "teacher" : "teachers"}</span>
          {(query || subject) && <button type="button" onClick={reset}><X size={15}/> Clear</button>}
        </div>
        {!filtered.length && <p>No matching teachers. Try another name or clear the filters.</p>}
        <div className="faculty-cards">
          {filtered.map((teacher, i) => (
            <article key={teacher.name + i}>
              <Photo teacher={teacher} />
              <div className="faculty-details">
                {teacher.subject && <p className="faculty-subject">{teacher.subject}</p>}
                <h3>{teacher.name}</h3>
                {teacher.designation && <p>{teacher.designation}</p>}
                {teacher.qualification && <p className="faculty-degree"><GraduationCap size={19}/>{teacher.qualification}</p>}
              </div>
            </article>
          ))}
        </div>
      </>}
    </section>
  );
}
