"use client";

import Image from "next/image";
import { Atom, BookOpen, CodeXml, Earth, Languages, Sigma, ArrowLeft, ArrowRight, ArrowUpRight, GraduationCap, Search, X } from "lucide-react";
import { useRef, useState } from "react";

type Teacher = {
  name: string;
  subject?: string;
  designation?: string;
  qualification?: string;
  photo?: string;
  frame?: [number, number, number];
};

const symbols: Record<string, typeof BookOpen> = {
  Mathematics: Sigma, English: BookOpen, Science: Atom, Hindi: Languages,
  "Social Science": Earth, "Computer Science": CodeXml,
};

function FacultyPortrait({ person }: { person: Teacher }) {
  const SymbolIcon = symbols[person.subject ?? ""] ?? BookOpen;
  const frame = person.frame;
  const principal = person.designation === "Principal";
  return (
    <article className="educator">
      <div className="educator-photo">
        {person.photo ? (
          <Image src={person.photo} alt={person.name} width={480} height={640}
            style={frame ? {
              position: "absolute", width: frame[0] + "%", maxWidth: "none", height: "auto", aspectRatio: "auto",
              left: frame[1] + "%", top: frame[2] + "%", transform: "none",
            } : undefined}
            sizes={frame ? "640px" : "(max-width: 600px) 75vw, (max-width: 960px) 40vw, 280px"} />
        ) : (
          <div className="educator-seal" aria-hidden="true">
            {principal ? <Image src="/school-logo.png" width={92} height={92} alt="" /> :
              <SymbolIcon size={76} strokeWidth={1.1} />}
            <span>{principal ? "SKIC · 2004" : "Photo awaited"}</span>
          </div>
        )}
        {principal && <span className="principal-ribbon">Principal</span>}
      </div>
      <div className="educator-text">
        <p className="educator-subject">{person.subject || (principal ? "School leadership" : "Faculty")}</p>
        <h3>{person.name}</h3>
        {!principal && person.designation && person.designation !== "Teacher" &&
          <p>{person.designation}</p>}
        {person.qualification && <p className="educator-degree"><GraduationCap size={18} aria-hidden />{person.qualification}</p>}
      </div>
    </article>
  );
}

export default function FacultyDirectory({ principal, teachers, demo }: {
  principal: Teacher;
  teachers: Teacher[];
  demo: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("");
  const rail = useRef<HTMLDivElement>(null);
  const people = [principal, ...teachers];
  const subjects = Array.from(new Set(people.flatMap(t => t.subject ? [t.subject] : []))).sort();
  const visible = expanded ? people.filter(t =>
    (!subject || t.subject === subject) &&
    [t.name, t.subject, t.qualification, t.designation].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  ) : people;

  function move(step: number) {
    const list = rail.current;
    if (!list || list.children.length < 2) return;
    const stride = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
    const end = list.scrollWidth - list.clientWidth;
    const left = step > 0 && list.scrollLeft >= end - 2 ? 0 :
      step < 0 && list.scrollLeft < 2 ? end : list.scrollLeft + stride * step;
    list.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section id="teachers" aria-labelledby="faculty-title">
      <div className="frame block-space">
        <div className="faculty-head">
          <div>
            <p className="kicker">SKIC Faculty</p>
            <h2 id="faculty-title">Meet our <em>teachers</em></h2>
            <p lang="hi">हमारे शिक्षक</p>
          </div>
          {people.length > 1 && <div className="faculty-controls">
            {!expanded && <div className="faculty-arrows" data-count={Math.min(people.length, 5)}>
              <button type="button" aria-label="Previous teacher" onClick={() => move(-1)}><ArrowLeft size={20}/></button>
              <button type="button" aria-label="Next teacher" onClick={() => move(1)}><ArrowRight size={20}/></button>
            </div>}
            <button type="button" className="faculty-toggle" aria-expanded={expanded} aria-controls="faculty-directory"
              onClick={() => { setExpanded(!expanded); setQuery(""); setSubject(""); }}>
              {expanded ? <>Close directory <X size={17}/></> : <>View all teachers <ArrowUpRight size={17}/></>}
            </button>
          </div>}
        </div>
        {demo && <p className="sample-note">Local preview · Numbered photos are awaiting names and qualifications.</p>}
        <div id="faculty-directory">
          {expanded && <div className="faculty-search">
            <label><Search size={18}/><input type="search" aria-label="Search teachers" placeholder={demo ? "Name or photo number" : "Name or subject"}
              value={query} onChange={e => setQuery(e.target.value)} /></label>
            {subjects.length > 0 && <select aria-label="Filter by subject" value={subject} onChange={e => setSubject(e.target.value)}>
              <option value="">All subjects</option>
              {subjects.map(s => <option key={s}>{s}</option>)}
            </select>}
            <span role="status">{visible.length} {visible.length === 1 ? "profile" : "profiles"}</span>
            {(query || subject) && <button type="button" onClick={() => {setQuery(""); setSubject("");}}>Clear filters</button>}
          </div>}
          {!visible.length && <p>No matching teachers. Try another name or subject.</p>}
          <div key={String(expanded)} ref={rail} className={expanded ? "faculty-grid" : "faculty-rail"}
            role="group" aria-label="Teacher profiles" tabIndex={expanded ? undefined : 0}>
            {visible.map((person, i) => <FacultyPortrait key={person.name + i} person={person}/>)}
          </div>
        </div>
      </div>
    </section>
  );
}
