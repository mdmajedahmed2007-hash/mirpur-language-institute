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

const ROTATOR_WORDS = ["Chinese", "Japanese", "Korean", "German", "French", "Chinese"];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-lilac">
        <div className="drift pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-magenta-500/25 blur-3xl" />
        <div className="drift-slow pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-grape-500/25 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-fuchsia-400/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div>
            <p className="rise rise-1 inline-flex items-center gap-2 rounded-full border border-grape-300 bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-grape-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-magenta-600 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-magenta-600" />
              </span>
              Mirpur, Dhaka — Admission Open
            </p>
            <h1 className="rise rise-2 mt-6 font-display text-5xl font-black leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Language <span className="text-gradient-anim">For Life.</span>
              <span className="mt-3 block text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                Learn{" "}
                <span className="word-rotator text-grape-700">
                  <span>
                    {ROTATOR_WORDS.map((w, i) => (
                      <span key={i} className="block">
                        {w}
                      </span>
                    ))}
                  </span>
                </span>{" "}
                with MLI.
              </span>
              <span className="mt-2 block text-2xl font-bold text-magenta-600 sm:text-3xl">Learn Today, Lead Tomorrow.</span>
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              Mirpur Language Institute (MLI) teaches 11 languages — Chinese, IELTS, Japanese, Korean, German, French, Italian, Spanish, Russian, Portuguese, Arabic and Spoken English — in small batches of 10, with experienced teachers and individual care.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <Link href="/admission" className="btn-arrow group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-grape-800 to-magenta-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-grape-800/30 transition hover:scale-[1.03] hover:shadow-xl">
                Apply for Admission <span className="arrow">→</span>
              </Link>
              <Link href="/courses" className="btn-arrow group inline-flex items-center gap-2 rounded-full border-2 border-grape-800 bg-white px-7 py-3.5 text-sm font-bold text-grape-800 transition hover:scale-[1.03] hover:bg-grape-50">
                Explore Courses <span className="arrow">→</span>
              </Link>
            </div>
            <p className="rise rise-5 mt-6 text-sm font-semibold text-ink/60">New batches starting soon — limited seats. Call <a className="font-bold text-grape-800 underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> for batch timing and fees.</p>
          </div>
          <div className="rise rise-3 relative mx-auto w-full max-w-md">
            <div className="spin-slow pointer-events-none absolute -inset-4 rounded-full border-2 border-dashed border-magenta-400/50" />
            <div className="floaty relative overflow-hidden rounded-[2.5rem] bg-white p-6 shadow-2xl shadow-grape-900/20 ring-1 ring-grape-100">
              <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-magenta-600/10" />
              <Image src="/logo.png" alt="Mirpur Language Institute — MLI logo" width={640} height={640} className="relative h-auto w-full rounded-full" priority />
              <div className="relative mt-6 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-bold text-grape-800">MLI — Language For Life</p>
                  <p className="text-sm text-ink/60">741, West Shewrapara, Mirpur, Dhaka</p>
                </div>
                <span className="shrink-0 rounded-full bg-grape-100 px-3 py-1 text-xs font-extrabold text-grape-800">Est. in Mirpur</span>
              </div>
            </div>
            <div className="bob absolute -bottom-4 -left-3 rounded-2xl bg-grape-800 px-4 py-3 text-white shadow-xl shadow-grape-900/30 sm:-left-8">
              <p className="font-display text-lg font-black leading-none">HSK 1–4 • IELTS</p>
              <p className="mt-1 text-xs font-bold text-white/75">11 languages, batches of 10</p>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Stats band */}
      <section className="bg-grape-950 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 py-10 sm:px-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className="reveal px-4 py-4 text-center lg:border-l lg:border-white/10 lg:first:border-l-0" style={{ animationDelay: `${i * 0.08}s` }}>
              <p className="font-display text-4xl font-black text-magenta-400 sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm font-bold uppercase tracking-wider text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Course preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-600">Our courses</p>
            <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Eleven languages. One institute.</h2>
          </div>
          <Link href="/courses" className="btn-arrow group rounded-full border-2 border-grape-800 px-5 py-2.5 text-sm font-bold text-grape-800 transition hover:bg-grape-50">All courses <span className="arrow inline-block">→</span></Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PREVIEW.map((c, i) => (
            <Link key={c.name} href={c.href} className="reveal card-lift group flex flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-grape-100 hover:shadow-xl hover:shadow-grape-900/10 hover:ring-grape-300" style={{ animationDelay: `${i * 0.08}s` }}>
              <div>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold text-white ${c.color}`}>{c.tag}</span>
                <h3 className="mt-4 font-display text-2xl font-bold text-ink transition group-hover:text-grape-800">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{c.desc}</p>
              </div>
              <p className="mt-5 text-sm font-bold text-magenta-600">Learn more <span className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why MLI — editorial split */}
      <section className="bg-lilac">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-600">Why MLI</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight tracking-tight text-ink sm:text-5xl">
              Small batches. <span className="text-gradient-anim">Serious teaching.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">
              MLI works for young learners to provide quality education in every aspect of language skills — with a vibrant, supportive community of learners, cultural events and shared milestones.
            </p>
            <Link href="/why-mli" className="btn-arrow group mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:scale-[1.03] hover:bg-grape-900">Why students choose MLI <span className="arrow">→</span></Link>
          </div>
          <ul className="space-y-4">
            {WHY.map((w, i) => (
              <li key={w.title} className="reveal card-lift flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-grape-100 hover:shadow-lg hover:shadow-grape-900/10" style={{ animationDelay: `${i * 0.08}s` }}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-grape-700 to-magenta-600 font-display text-lg font-black text-white">{i + 1}</span>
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
        <p className="reveal text-center text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-600">Admission</p>
        <h2 className="reveal mt-2 text-center font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Three steps to your first class</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.n} className="reveal card-lift relative rounded-3xl border-t-8 border-grape-700 bg-white p-6 ring-1 ring-grape-100 hover:border-magenta-600 hover:shadow-xl hover:shadow-grape-900/10" style={{ animationDelay: `${i * 0.1}s` }}>
              <p className="font-display text-5xl font-black text-gradient-anim">{s.n}</p>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.desc}</p>
            </li>
          ))}
        </ol>
        <div className="reveal mt-10 text-center">
          <Link href="/admission" className="btn-arrow group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-magenta-600 to-grape-700 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-magenta-600/30 transition hover:scale-[1.03] hover:shadow-xl">Start your application <span className="arrow">→</span></Link>
        </div>
      </section>

      {/* Contact strip */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="reveal overflow-hidden rounded-[2rem] bg-gradient-to-r from-grape-800 via-grape-900 to-magenta-700 px-6 py-10 text-white sm:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-3xl font-black tracking-tight">Visit us in Mirpur</h2>
              <p className="mt-2 text-white/80">{ADDRESS} — call <a className="font-bold text-white underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> for batch timing and fees.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-grape-800 transition hover:scale-[1.03] hover:bg-grape-100">Contact &amp; directions</Link>
              <Link href="/track" className="rounded-full border-2 border-white/60 px-6 py-3 text-sm font-bold text-white transition hover:scale-[1.03] hover:bg-white/10">Track application</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
