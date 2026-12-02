"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_PHONE } from "@/lib/site";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/ielts", label: "IELTS" },
  { href: "/chinese", label: "Chinese (HSK)" },
  { href: "/why-mli", label: "Why MLI" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-grape-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Mirpur Language Institute — home">
          <Image src="/logo.png" alt="Mirpur Language Institute logo" width={52} height={52} className="h-12 w-12 rounded-full ring-2 ring-grape-200" priority />
          <span className="leading-tight">
            <span className="block font-display text-lg font-black tracking-tight text-grape-800 sm:text-xl">Mirpur Language Institute</span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-magenta-600">Language For Life</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`rounded-full px-3 py-2 text-sm font-bold ${pathname === l.href ? "bg-grape-100 text-grape-800" : "text-ink/70 hover:bg-grape-50 hover:text-grape-800"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:+880${MAIN_PHONE}`} className="hidden rounded-full bg-grape-800 px-4 py-2 text-sm font-bold text-white hover:bg-grape-900 sm:block">
            {MAIN_PHONE}
          </a>
          <Link href="/admission" className="rounded-full bg-magenta-600 px-4 py-2 text-sm font-bold text-white hover:bg-magenta-700">
            Apply Now
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="flex h-10 w-10 items-center justify-center rounded-full border border-grape-200 text-grape-800 lg:hidden">
            <span className="text-xl leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-grape-100 bg-white px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`rounded-xl px-3 py-2.5 text-sm font-bold ${pathname === l.href ? "bg-grape-100 text-grape-800" : "text-ink/70"}`}>
                {l.label}
              </Link>
            ))}
            <a href={`tel:+880${MAIN_PHONE}`} className="rounded-xl bg-grape-50 px-3 py-2.5 text-sm font-bold text-grape-800">Call {MAIN_PHONE}</a>
          </div>
        </nav>
      )}
    </header>
  );
}
