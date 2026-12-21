"use client";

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
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5"
        >
          <Image
            src="/school-logo.png"
            alt="Shri Krishna Inter College"
            width={52}
            height={52}
            className="h-11 w-11 object-contain sm:h-12 sm:w-12"
          />

          <div className="leading-tight">
            <p className="text-[15px] font-semibold text-[#245d82] sm:text-lg">
              श्री कृष्ण इंटर कॉलेज
            </p>

            <p className="mt-1 text-[9px] font-medium text-slate-500 sm:text-[11px]">
              पूरावहोरिया, गद्दोपुर, जौनपुर
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium text-slate-600 transition-colors hover:text-[#245d82]"
            >
              {link.label}
            </a>
          ))}

          <Link
            href="/sign-in"
            className="rounded-md border border-[#d5e2e9] px-3.5 py-2 text-[13px] font-semibold text-[#245d82] transition-colors hover:bg-[#edf4f8]"
          >
            Sign In
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-700 transition hover:bg-slate-50 lg:hidden"
          aria-label="Toggle menu"
        >
          <span className="text-xl leading-none">
            {open ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-[#edf4f8] hover:text-[#245d82]"
              >
                {link.label}
              </a>
            ))}

            <Link
              href="/sign-in"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-[#245d82] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#1d4e6e]"
            >
              Student / Teacher / Admin Sign In
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default PublicNavbar;