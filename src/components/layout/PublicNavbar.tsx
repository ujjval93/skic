"use client";
import { Menu, X, LogIn, Phone, GraduationCap, Megaphone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";

const links = [
  ["About", "about"],
  ["Academics", "academics"],
  ["Teachers", "teachers"],
  ["Toppers", "toppers"],
  ["Admissions", "admissions"],
  ["News", "news"],
  ["Contact", "contact"],
];

export default function PublicNavbar({ showFounders = false }: { showFounders?: boolean }) {
  const navigation = showFounders ? [links[0], ["Founders", "founders"], ...links.slice(1)] : links;
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <>
      <a href="#main" className="skip-school">
        Skip to content
      </a>
      <div className="shortcuts">
        <div className="frame">
          <a href="tel:+919621379990">
            <Phone size={14} /> <span>+91 96213 79990</span>
          </a>
          <a href="#news">
            <Megaphone size={16} /> Notices
          </a>
          <Link href="/list/results" prefetch={false}>
            <GraduationCap size={17} /> Results
          </Link>
        </div>
      </div>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <div className="frame bar">
          <a href="#top" className="brand" onClick={() => setOpen(false)}>
            <Image src="/school-logo.png" alt="" width={54} height={54} />
            <span>
              Shri Krishna Inter College
              <small lang="hi">श्री कृष्ण इंटर कॉलेज, जौनपुर</small>
            </span>
          </a>
          <button
            ref={toggle}
            aria-controls="school-links"
            aria-expanded={open}
            aria-label="Toggle menu"
            className="xl:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            aria-label="Main"
            id="school-links"
            className={open ? "flex" : "hidden xl:flex"}
          >
            {navigation.map(([label, id]) => (
              <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <Link className="cta" href="/sign-in">
              <LogIn size={17} /> Sign in
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
