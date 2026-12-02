import Link from "next/link";
import { MAIN_PHONE } from "@/lib/site";

export const metadata = { title: "IELTS Preparation & Standard Mock Tests" };

const PACKAGES = [
  { tests: "1 test", price: "500 TK", per: "500 TK per test" },
  { tests: "3 tests", price: "1,000 TK", per: "≈ 333 TK per test" },
  { tests: "5 tests", price: "1,500 TK", per: "300 TK per test" },
  { tests: "10 tests", price: "3,000 TK", per: "300 TK per test" },
];

const BENEFITS = [
  { title: "Exam-style mock tests", desc: "Standard mock tests that feel like the real IELTS exam — so test day holds no surprises." },
  { title: "Expert guidance & feedback", desc: "Teachers review your performance and tell you exactly what to improve." },
  { title: "Flexible schedule", desc: "Book your mock tests at a time that fits your routine." },
  { title: "Affordable pricing", desc: "One test for 500 TK, with bigger packages that bring the per-test price down." },
];

export default function IeltsPage() {
  return (
    <>
      <section className="bg-grape-950 px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-400">IELTS</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">Preparation is the key to success. We are here for your best shot.</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
            IELTS preparation and standard mock tests at Mirpur Language Institute — exam-style practice, expert feedback and a flexible schedule.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/admission" className="rounded-full bg-magenta-600 px-7 py-3.5 text-sm font-bold text-white hover:bg-magenta-700">Apply for IELTS →</Link>
            <a href={`tel:+880${MAIN_PHONE}`} className="rounded-full border-2 border-white/60 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/10">Call {MAIN_PHONE}</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-black tracking-tight text-ink">Standard Mock Tests — pricing</h2>
        <p className="mt-2 max-w-2xl text-ink/65">Mock test prices as announced by MLI. Course fees for IELTS preparation are not listed online — call for current fees.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((p, i) => (
            <article key={p.tests} className={`rounded-3xl p-6 text-center ring-1 ${i === 3 ? "bg-grape-800 text-white ring-grape-800" : "bg-white ring-grape-100"}`}>
              <p className={`text-sm font-extrabold uppercase tracking-wider ${i === 3 ? "text-magenta-400" : "text-magenta-600"}`}>{p.tests}</p>
              <p className="mt-3 font-display text-4xl font-black">{p.price}</p>
              <p className={`mt-2 text-sm font-semibold ${i === 3 ? "text-white/75" : "text-ink/60"}`}>{p.per}</p>
              {i === 3 && <p className="mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold">Best value</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="bg-lilac">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-black tracking-tight text-ink">Why take your mocks at MLI?</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {BENEFITS.map((b, i) => (
              <article key={b.title} className="flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-grape-100">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-grape-800 font-display text-lg font-black text-white">{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{b.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{b.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-[2rem] bg-grape-800 px-6 py-8 text-white sm:px-10">
            <h3 className="font-display text-2xl font-black">Ready to test yourself?</h3>
            <p className="mt-2 text-white/80">Apply online and mention IELTS in your course choice, or call <a className="font-bold text-white underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> to book a mock test.</p>
            <Link href="/admission" className="mt-5 inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-grape-800 hover:bg-grape-100">Apply now →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
