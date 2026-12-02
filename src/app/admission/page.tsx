import Link from "next/link";
import AdmissionForm from "@/components/AdmissionForm";
import { MAIN_PHONE } from "@/lib/site";

export const metadata = { title: "Admission — Apply Online" };

const STEPS = [
  { n: "01", title: "Choose your language", desc: "Pick from 11 languages on the courses page." },
  { n: "02", title: "Fill in the form", desc: "Name, mobile number, course and preferred batch. You get a reference number right away." },
  { n: "03", title: "Call to confirm", desc: `Call ${MAIN_PHONE} to confirm your seat, batch timing and fees. New batches start soon — seats are limited.` },
];

export default function AdmissionPage() {
  return (
    <>
      <section className="bg-grape-950 px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-400">Admission open</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">Apply for admission</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">Three steps, five minutes. Fill in the form, save your reference number, and call the institute to confirm your seat.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-display text-3xl font-black tracking-tight text-ink">How admission works</h2>
            <ol className="mt-6 space-y-4">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-4 rounded-2xl bg-lilac p-5">
                  <span className="font-display text-3xl font-black text-grape-300">{s.n}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/65">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-2xl bg-grape-800 p-6 text-white">
              <h3 className="font-display text-lg font-bold">Prefer to talk first?</h3>
              <p className="mt-1 text-sm text-white/80">Call <a className="font-bold text-white underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> for batch timing, fees and current offers. You can also <Link className="font-bold text-white underline underline-offset-4" href="/track">track an application</Link> you already submitted.</p>
            </div>
          </div>
          <AdmissionForm />
        </div>
      </section>
    </>
  );
}
