import Image from "next/image";
import Link from "next/link";
import Marquee from "@/components/Marquee";
import { ADDRESS, MAIN_PHONE } from "@/lib/site";

export const metadata = { title: "Mirpur Language Institute (MLI) — Language For Life" };

const STATS = [
  { value: "26K+", label: "Facebook followers" },
  { value: "11", label: "Languages taught" },
  { value: "10", label: "Students per batch" },
  { value: "1 year", label: "Studentship" },
];

const PREVIEW = [
  { name: "Chinese (HSK 1–4)", tag: "Most popular", desc: "From 150+ words at HSK 1 to 1,200+ words at HSK 4 — beginner conversations to fluency.", href: "/chinese", color: "bg-grape-800" },
  { name: "IELTS", tag: "Mock tests 500 TK", desc: "Exam-style standard mock tests with expert guidance and feedback, on a flexible schedule.", href: "/ielts", color: "bg-magenta-600" },
  { name: "Japanese", tag: "SSC/HSC offer", desc: "Japanese language learning with structured curriculum and interactive classes.", href: "/courses", color: "bg-grape-600" },
  { name: "Korean", tag: "Small batch", desc: "Learn Korean in a small batch of 10 students with individual care from teachers.", href: "/courses", color: "bg-ink" },
];

const WHY = [
  { title: "Experienced teachers", desc: "Learn from teachers who know the exam and the language inside out." },
  { title: "Small batches of 10", desc: "Limited seats in every batch, so every student gets individual care." },
  { title: "Structured curriculum", desc: "A clear path from your first word to exam-ready fluency." },
  { title: "Job placement & consultancy", desc: "One-year studentship with job placement opportunities and consultancy support." },
];

const STEPS = [
  { n: "01", title: "Choose your language", desc: "Pick from 11 languages — Chinese, IELTS, Japanese, Korean, German, French, Italian, Spanish, Russian, Portuguese, Arabic or Spoken English." },
  { n: "02", title: "Apply online", desc: "Fill in the admission form with your name, mobile and preferred batch. You get a reference number instantly." },
  { n: "03", title: "Call to confirm", desc: `Call ${MAIN_PHONE} to confirm your seat and batch timing. New batches start soon and seats are limited.` },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-lilac">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-magenta-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-grape-500/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-grape-300 bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-grape-800">
              <span className="h-2 w-2 rounded-full bg-magenta-600" /> Mirpur, Dhaka — Admission Open
            </p>
            <h1 className="mt-6 font-display text-5xl font-black leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Language <span className="text-grape-700">For Life.</span>
              <span className="mt-2 block text-3xl font-bold text-magenta-600 sm:text-4xl lg:text-5xl">Learn Today, Lead Tomorrow.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              Mirpur Language Institute (MLI) teaches 11 languages — Chinese, IELTS, Japanese, Korean, German, French, Italian, Spanish, Russian, Portuguese, Arabic and Spoken English — in small batches of 10, with experienced teachers and individual care.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/admission" className="rounded-full bg-grape-800 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-grape-800/30 hover:bg-grape-900">Apply for Admission →</Link>
              <Link href="/courses" className="rounded-full border-2 border-grape-800 bg-white px-7 py-3.5 text-sm font-bold text-grape-800 hover:bg-grape-50">Explore Courses</Link>
            </div>
            <p className="mt-6 text-sm font-semibold text-ink/60">New batches starting soon — limited seats. Call <a className="font-bold text-grape-800 underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> for batch timing and fees.</p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-magenta-600/20" />
            <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl shadow-grape-900/20 ring-1 ring-grape-100">
              <Image src="/logo.png" alt="Mirpur Language Institute — MLI logo" width={640} height={640} className="h-auto w-full rounded-full" priority />
              <div className="mt-6 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-bold text-grape-800">MLI — Language For Life</p>
                  <p className="text-sm text-ink/60">741, West Shewrapara, Mirpur, Dhaka</p>
                </div>
                <span className="shrink-0 rounded-full bg-grape-100 px-3 py-1 text-xs font-extrabold text-grape-800">Est. in Mirpur</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Stats band */}
      <section className="bg-grape-950 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 py-10 sm:px-6 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="px-4 py-4 text-center lg:border-l lg:border-white/10 lg:first:border-l-0">
              <p className="font-display text-4xl font-black text-magenta-400 sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm font-bold uppercase tracking-wider text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Course preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-600">Our courses</p>
            <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Eleven languages. One institute.</h2>
          </div>
          <Link href="/courses" className="rounded-full border-2 border-grape-800 px-5 py-2.5 text-sm font-bold text-grape-800 hover:bg-grape-50">All courses →</Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PREVIEW.map((c) => (
            <Link key={c.name} href={c.href} className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-grape-100 transition hover:shadow-xl hover:shadow-grape-900/10">
              <div>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold text-white ${c.color}`}>{c.tag}</span>
                <h3 className="mt-4 font-display text-2xl font-bold text-ink group-hover:text-grape-800">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{c.desc}</p>
              </div>
              <p className="mt-5 text-sm font-bold text-magenta-600">Learn more →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why MLI — editorial split */}
      <section className="bg-lilac">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-600">Why MLI</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight tracking-tight text-ink sm:text-5xl">
              Small batches. <span className="text-grape-700">Serious teaching.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">
              MLI works for young learners to provide quality education in every aspect of language skills — with a vibrant, supportive community of learners, cultural events and shared milestones.
            </p>
            <Link href="/why-mli" className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-bold text-white hover:bg-grape-900">Why students choose MLI →</Link>
          </div>
          <ul className="space-y-4">
            {WHY.map((w, i) => (
              <li key={w.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-grape-100">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-grape-800 font-display text-lg font-black text-white">{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{w.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{w.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Admission steps timeline */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-center text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-600">Admission</p>
        <h2 className="mt-2 text-center font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Three steps to your first class</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="relative rounded-3xl border-t-8 border-grape-700 bg-white p-6 ring-1 ring-grape-100">
              <p className="font-display text-5xl font-black text-grape-200">{s.n}</p>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link href="/admission" className="inline-block rounded-full bg-magenta-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-magenta-600/30 hover:bg-magenta-700">Start your application →</Link>
        </div>
      </section>

      {/* Contact strip */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] bg-grape-800 px-6 py-10 text-white sm:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-3xl font-black tracking-tight">Visit us in Mirpur</h2>
              <p className="mt-2 text-white/80">{ADDRESS} — call <a className="font-bold text-white underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> for batch timing and fees.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-grape-800 hover:bg-grape-100">Contact &amp; directions</Link>
              <Link href="/track" className="rounded-full border-2 border-white/60 px-6 py-3 text-sm font-bold text-white hover:bg-white/10">Track application</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
