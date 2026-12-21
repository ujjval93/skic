"use client";
import { Menu, X, LogIn } from "lucide-react";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Admissions", href: "#admissions" },
  { label: "News & Events", href: "#news" },
  { label: "Contact", href: "#contact" },
];

const PublicNavbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="frame bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image src="/school-logo.png" alt="" width={54} height={54} />
          <span>
            Shri Krishna Inter College
            <small lang="hi">श्री कृष्ण इंटर कॉलेज, जौनपुर</small>
          </span>
        </Link>
        <button
          aria-controls="school-links"
          aria-expanded={open}
          aria-label="Toggle menu"
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="school-links" className={open ? "flex" : "hidden lg:flex"}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <Link className="cta" href="/sign-in">
            <LogIn size={17} /> Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
};
export default PublicNavbar;
