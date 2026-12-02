import Link from "next/link";

export const metadata = { title: "Why MLI — Experienced Teachers, Small Batches" };

const BENEFITS = [
  { title: "Experienced teachers", desc: "Teachers who know their language and their exam — and know how to teach both.", icon: "🎓" },
  { title: "Structured curriculum", desc: "A clear, step-by-step path from your first word to exam-ready fluency.", icon: "📚" },
  { title: "Interactive classes", desc: "Classes built around speaking and practice, not just lectures and notes.", icon: "💬" },
  { title: "Exam preparation", desc: "Focused preparation for HSK, IELTS and other language exams.", icon: "🎯" },
  { title: "One-year studentship", desc: "A full year of studentship with the institute when you enrol.", icon: "🗓️" },
  { title: "Job placement opportunities", desc: "MLI supports students with job placement opportunities after their course.", icon: "💼" },
  { title: "Consultancy support", desc: "Guidance and consultancy support for students planning study or work abroad.", icon: "🧭" },
  { title: "Individual care", desc: "Small batches of 10 students, so every student gets personal attention.", icon: "🤝" },
  { title: "Excellent learning environment", desc: "A vibrant, supportive community of learners — with cultural events and shared milestones.", icon: "🌟" },
];

export default function WhyMliPage() {
  return (
    <>
      <section className="bg-grape-950 px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-400">Why MLI</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">Why students choose Mirpur Language Institute</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">Nine reasons, all from what MLI itself promises its students — nothing added, nothing invented.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <article key={b.title} className={`rounded-3xl p-6 ring-1 ${i === 0 ? "bg-grape-800 text-white ring-grape-800 sm:col-span-2 lg:col-span-1" : "bg-white ring-grape-100"}`}>
              <span className="text-3xl" aria-hidden="true">{b.icon}</span>
              <h2 className="mt-3 font-display text-xl font-bold">{b.title}</h2>
              <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-white/80" : "text-ink/65"}`}>{b.desc}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-[2rem] bg-lilac px-6 py-10 text-center sm:px-10">
          <h2 className="font-display text-3xl font-black text-ink">Ready to start?</h2>
          <p className="mx-auto mt-2 max-w-xl text-ink/65">New batches starting soon — limited seats in every batch of 10.</p>
          <Link href="/admission" className="mt-6 inline-block rounded-full bg-magenta-600 px-8 py-3.5 text-sm font-bold text-white hover:bg-magenta-700">Apply for admission →</Link>
        </div>
      </section>
    </>
  );
}
