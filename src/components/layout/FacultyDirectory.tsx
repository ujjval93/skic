"use client";

import Image from "next/image";
import { Atom, BookOpen, CodeXml, Earth, Languages, Sigma, ChevronLeft, ChevronRight, LayoutGrid, Pause, Play, Search, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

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
              left: frame[1] + "%", top: (frame[2] * 4 / 3) + "%", transform: "none",
            } : undefined}
            sizes={frame ? "640px" : "(max-width: 600px) 75vw, (max-width: 960px) 40vw, 280px"} />
        ) : (
          <div className="educator-seal" aria-hidden="true">
            {principal ? <Image src="/school-logo.png" width={92} height={92} alt="" /> :
              <SymbolIcon size={76} strokeWidth={1.1} />}
            <span>{principal ? "SKIC · 2004" : "Photo awaited"}</span>
          </div>
        )}
      </div>
      <div className="educator-text">
        <h3>{person.name}</h3>
        {person.designation && <p className="educator-role">{person.designation}</p>}
        {person.subject && <p className="educator-role">{person.subject}</p>}
        {person.qualification && <p className="educator-degree">{person.qualification}</p>}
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
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [canSlide, setCanSlide] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const start = offset % people.length;
  const subjects = Array.from(new Set(people.flatMap(t => t.subject?.split(", ") ?? []))).sort();
  const visible = expanded ? people.filter(t =>
    (!subject || t.subject?.split(", ").includes(subject)) &&
    [t.name, t.subject, t.qualification, t.designation].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  ) : [...people.slice(start), ...people.slice(0, start)];

  useEffect(() => {
    const list = rail.current;
    if (!list || expanded) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const update = () => {
      setReduced(motion.matches);
      setInView(onScreen && !document.hidden);
      setCanSlide(list.scrollWidth > list.clientWidth + 2);
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(update);
    observer.observe(list);
    resize.observe(list);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, [expanded, people.length]);

  // At the first card, rotate the last profile to the front without scrolling
  // backwards through the entire directory.
  useLayoutEffect(() => {
    const list = rail.current;
    if (!list || list.children.length < 2) return;
    const stride = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
    list.scrollLeft = 0;
    const animations = Array.from(list.children, card => card.animate(
      [{ translate: "-" + stride + "px 0" }, { translate: "0px 0" }],
      { duration: 550, easing: "cubic-bezier(.22,.7,.26,1)" }
    ));
    return () => animations.forEach(animation => animation.cancel());
  }, [offset]);

  useEffect(() => {
    const list = rail.current;
    if (!list || expanded || paused || interacting || !canSlide || !inView || reduced) return;
    let timer: number;
    function schedule() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!list || document.hidden) return;
        if (list.scrollLeft > 2) {
          const stride = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
          list.scrollBy({ left: -stride, behavior: "smooth" });
        } else {
          setOffset(current => (current + people.length - 1) % people.length);
        }
        schedule();
      }, 3550);
    }
    schedule();
    list.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.clearTimeout(timer);
      list.removeEventListener("scroll", schedule);
    };
  }, [expanded, paused, interacting, canSlide, inView, reduced, people.length]);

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
          <p><BookOpen size={20} aria-hidden /> Our academic team</p>
          <h2 id="faculty-title">Meet the <span>SKIC</span> Faculty</h2>
        </div>
        {process.env.NODE_ENV === "development" && !teachers.length &&
          <p className="sample-note">Local preview · Check public/faculty-local/staff.json and the photo files, then refresh.</p>}
        {people.length > 1 && expanded && <button type="button" className="faculty-toggle"
          onClick={() => { setExpanded(false); setQuery(""); setSubject(""); }}>
          <X size={17}/> Close directory
        </button>}
        <div id="faculty-directory"
          onPointerEnter={event => { if (event.pointerType === "mouse") setInteracting(true); }}
          onPointerLeave={() => setInteracting(false)}
          onTouchStart={() => setInteracting(true)}
          onTouchEnd={() => setInteracting(false)}
          onTouchCancel={() => setInteracting(false)}
          onFocus={event => { if (event.target.matches(":focus-visible")) setPaused(true); }}>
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
          {!expanded && people.length > 1 && <div className="faculty-arrows" data-count={Math.min(people.length, 5)}>
            <button type="button" aria-label="Previous teacher" onClick={() => move(-1)}><ChevronLeft size={29}/></button>
            <button type="button" aria-label="Next teacher" onClick={() => move(1)}><ChevronRight size={29}/></button>
          </div>}
          <div key={String(expanded)} ref={rail} className={expanded ? "faculty-grid" : "faculty-rail"}
            role="group" aria-label="Teacher profiles" tabIndex={expanded ? undefined : 0}>
            {visible.map((person, i) => <FacultyPortrait key={person.name + (expanded ? i : (start + i) % people.length)} person={person}/>)}
          </div>
        </div>
        {!expanded && canSlide && !reduced && <button type="button" className="faculty-toggle"
          style={{ marginRight: 10, marginBottom: 8 }} aria-controls="faculty-directory"
          onClick={() => setPaused(value => !value)}>
          {paused ? <><Play size={16}/> Play</> : <><Pause size={16}/> Pause</>}
        </button>}
        {people.length > 1 && !expanded && <button type="button" className="faculty-toggle"
          aria-controls="faculty-directory" onClick={() => setExpanded(true)}>
          <LayoutGrid size={17}/> View all teachers
        </button>}
        {demo && <p className="sample-note">Local preview · Numbered photos are awaiting names and qualifications.</p>}
      </div>
    </section>
  );
}
