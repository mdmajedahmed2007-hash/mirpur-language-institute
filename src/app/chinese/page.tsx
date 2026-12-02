import Link from "next/link";
import { MAIN_PHONE } from "@/lib/site";

export const metadata = { title: "Chinese Language — HSK Level 1, 2, 3, 4" };

const LEVELS = [
  { level: "HSK 1", words: "150+ words", desc: "Beginner conversations — your first steps in Chinese.", skills: "Basic greetings, simple sentences, everyday words" },
  { level: "HSK 2", words: "300+ words", desc: "Build on the basics and handle simple daily communication.", skills: "Daily conversations, simple reading, basic writing" },
  { level: "HSK 3", words: "600+ words", desc: "Move beyond the basics — talk about your life, work and plans.", skills: "Longer conversations, reading short texts, structured writing" },
  { level: "HSK 4", words: "1,200+ words", desc: "Toward fluency — discuss a wide range of topics with confidence.", skills: "Fluent conversation, reading, writing on many topics" },
];

const FEATURES = [
  { title: "Experienced teachers", desc: "Teachers who know the HSK exam and how to get you through it." },
  { title: "Structured curriculum", desc: "A clear ladder from HSK 1 to HSK 4 — you always know the next step." },
  { title: "Interactive classes", desc: "Speak from day one. Classes are built around practice, not just lectures." },
  { title: "Exam preparation", desc: "Focused HSK exam preparation alongside the language itself." },
];

export default function ChinesePage() {
  return (
    <>
      <section className="bg-grape-950 px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-400">Admission open</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">Start your Chinese language journey today.</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
            HSK Levels 1, 2, 3 and 4 at Mirpur Language Institute. New batch starting soon — limited seats.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/admission" className="rounded-full bg-magenta-600 px-7 py-3.5 text-sm font-bold text-white hover:bg-magenta-700">Enroll now →</Link>
            <a href={`tel:+880${MAIN_PHONE}`} className="rounded-full border-2 border-white/60 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/10">Call {MAIN_PHONE}</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-black tracking-tight text-ink">HSK levels at a glance</h2>
        <div className="mt-8 space-y-5">
          {LEVELS.map((l, i) => (
            <article key={l.level} className={`grid gap-4 rounded-3xl p-6 ring-1 md:grid-cols-[180px_1fr_1fr] md:items-center ${i % 2 === 0 ? "bg-white ring-grape-100" : "bg-lilac ring-grape-100"}`}>
              <div>
                <p className="font-display text-3xl font-black text-grape-800">{l.level}</p>
                <p className="mt-1 inline-block rounded-full bg-magenta-600 px-3 py-1 text-xs font-extrabold text-white">{l.words}</p>
              </div>
              <p className="leading-relaxed text-ink/75">{l.desc}</p>
              <p className="text-sm font-semibold text-ink/60">{l.skills}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink/60">Course fees are not listed online — call <a className="font-bold text-grape-800 underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> for current fees and batch timing.</p>
      </section>

      <section className="bg-lilac">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-black tracking-tight text-ink">Why learn Chinese at MLI?</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <article key={f.title} className="rounded-3xl border-l-8 border-magenta-600 bg-white p-6 ring-1 ring-grape-100">
                <h3 className="font-display text-xl font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{f.desc}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/admission" className="inline-block rounded-full bg-grape-800 px-8 py-3.5 text-sm font-bold text-white hover:bg-grape-900">Apply for HSK →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
