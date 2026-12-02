import Link from "next/link";
import { MAIN_PHONE } from "@/lib/site";

export const metadata = { title: "Courses — Chinese, IELTS, Japanese, Korean & more" };

const COURSES = [
  { name: "Chinese (HSK 1–4)", level: "Beginner → Fluency", desc: "HSK 1: 150+ words, beginner conversations. HSK 2: 300+ words. HSK 3: 600+ words. HSK 4: 1,200+ words toward fluency.", points: ["Experienced teachers", "Structured curriculum", "Interactive classes", "Exam preparation"], href: "/chinese", featured: true },
  { name: "IELTS", level: "Prep + Mock Tests", desc: "IELTS preparation with standard mock tests — exam-style tests, expert guidance and feedback, flexible schedule.", points: ["Standard mock tests: 500 TK each", "Packages: 3 for 1,000 TK · 5 for 1,500 TK · 10 for 3,000 TK", "Expert feedback"], href: "/ielts", featured: true },
  { name: "Japanese", level: "Language course", desc: "Japanese language learning with a structured curriculum and interactive classes.", points: ["Small batch — 10 students", "Structured curriculum", "Interactive classes"], href: "/admission", featured: false },
  { name: "Korean", level: "Language course", desc: "Learn Korean from the basics with individual care in a small batch.", points: ["Small batch — 10 students", "Individual care", "Interactive classes"], href: "/admission", featured: false },
  { name: "German", level: "Language course", desc: "German language learning for study and work opportunities abroad.", points: ["Experienced teachers", "Structured curriculum", "Exam preparation"], href: "/admission", featured: false },
  { name: "French", level: "Language course", desc: "French language learning — speaking, reading, writing and culture.", points: ["Experienced teachers", "Interactive classes", "Structured curriculum"], href: "/admission", featured: false },
  { name: "Italian", level: "Language course", desc: "Learn Italian and open new horizons — speak with confidence, learn a new culture.", points: ["Small batch — 10 students", "Morning & evening classes", "Interactive classes"], href: "/admission", featured: false },
  { name: "Spanish", level: "Language course", desc: "Spanish language learning with a structured, step-by-step curriculum.", points: ["Experienced teachers", "Structured curriculum", "Interactive classes"], href: "/admission", featured: false },
  { name: "Russian", level: "Language course", desc: "Russian language learning for study, work and travel.", points: ["Experienced teachers", "Structured curriculum", "Interactive classes"], href: "/admission", featured: false },
  { name: "Portuguese", level: "Language course", desc: "Portuguese language learning with experienced teachers.", points: ["Experienced teachers", "Structured curriculum", "Interactive classes"], href: "/admission", featured: false },
  { name: "Arabic", level: "Language course", desc: "Arabic language learning at Mirpur Language Institute.", points: ["Experienced teachers", "Structured curriculum", "Interactive classes"], href: "/admission", featured: false },
  { name: "Spoken English", level: "Speaking & fluency", desc: "Speak with confidence — improve speaking skills, pronunciation, confidence and fluency.", points: ["Small batch — 10 students", "Speaking practice", "Confidence building"], href: "/admission", featured: false },
];

export default function CoursesPage() {
  return (
    <>
      <section className="bg-grape-950 px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-400">All courses</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">Eleven languages. One place to learn them well.</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
            Every course runs in small batches of 10 students, with experienced teachers, a structured curriculum and interactive classes. Course fees are not listed online — call <a className="font-bold text-white underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> for current fees and batch timing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c) => (
            <article key={c.name} className={`flex flex-col rounded-3xl p-6 ring-1 ${c.featured ? "bg-grape-800 text-white ring-grape-800" : "bg-white ring-grape-100"}`}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-2xl font-bold">{c.name}</h2>
                <span className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide ${c.featured ? "bg-white/15 text-white" : "bg-grape-100 text-grape-800"}`}>{c.level}</span>
              </div>
              <p className={`mt-3 text-sm leading-relaxed ${c.featured ? "text-white/80" : "text-ink/65"}`}>{c.desc}</p>
              <ul className="mt-4 space-y-1.5">
                {c.points.map((p) => (
                  <li key={p} className={`flex gap-2 text-sm font-semibold ${c.featured ? "text-white/90" : "text-ink/75"}`}>
                    <span className={c.featured ? "text-magenta-400" : "text-magenta-600"}>✓</span> {p}
                  </li>
                ))}
              </ul>
              <p className={`mt-4 text-sm font-bold ${c.featured ? "text-white" : "text-grape-800"}`}>Fee: contact for fees</p>
              <Link href={c.href} className={`mt-5 inline-block rounded-full px-5 py-2.5 text-center text-sm font-bold ${c.featured ? "bg-white text-grape-800 hover:bg-grape-100" : "bg-grape-800 text-white hover:bg-grape-900"}`}>
                {c.href === "/admission" ? "Apply for this course →" : "View course →"}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="rounded-[2rem] border-2 border-dashed border-magenta-400 bg-magenta-600/5 px-6 py-8 sm:px-10">
          <h2 className="font-display text-2xl font-black text-ink">Special offer for SSC / HSC 2026 candidates</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink/70">
            MLI announced a limited-time offer for SSC / HSC 2026 candidates — German 50% off, IELTS 50% off, Japanese free, and 30% off Chinese, Korean, French, Italian, Spanish, Russian and Portuguese. Offers change, so please call <a className="font-bold text-grape-800 underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> to confirm the current offer before applying.
          </p>
        </div>
      </section>
    </>
  );
}
