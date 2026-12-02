import Image from "next/image";
import Link from "next/link";
import { ADDRESS, EMAIL, FACEBOOK_URL, MAIN_PHONE, PHONES } from "@/lib/site";

export const metadata = { title: "About MLI — Language For Life" };

export default function AboutPage() {
  return (
    <>
      <section className="bg-grape-950 px-4 py-16 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-400">About MLI</p>
            <h1 className="mt-3 font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">Language For Life.</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
              Mirpur Language Institute works for young learners to provide quality education in every aspect of language skills — and to encourage and facilitate Bangladeshi students to enhance their quality through language learning.
            </p>
          </div>
          <div className="mx-auto w-full max-w-xs">
            <Image src="/logo.png" alt="Mirpur Language Institute — MLI logo" width={480} height={480} className="h-auto w-full rounded-full ring-4 ring-white/20" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-black tracking-tight text-ink">Our mission</h2>
            <p className="mt-4 leading-relaxed text-ink/70">
              At Mirpur Language Institute, our mission is to empower individuals with the transformative power of language education. Linguistic proficiency is more than a skill — it is a bridge that connects people, cultures and opportunities.
            </p>
            <p className="mt-4 leading-relaxed text-ink/70">
              Our focus is on fostering a vibrant and supportive community of learners. Through collaborative learning experiences, cultural events and shared milestones, we work to cultivate a strong sense of belonging among our students.
            </p>
            <p className="mt-4 leading-relaxed text-ink/70">
              MLI also takes initiatives to encourage and facilitate Bangladeshi female students in enhancing their quality through language learning.
            </p>
          </div>
          <div className="rounded-3xl bg-lilac p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-ink">Visit the institute</h2>
            <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed text-ink/75">
              <p><span className="font-bold text-ink">Address:</span> {ADDRESS}</p>
              {PHONES.map((p) => (
                <p key={p}><span className="font-bold text-ink">Phone:</span> <a className="font-bold text-grape-800 underline underline-offset-4" href={`tel:+880${p}`}>{p}</a></p>
              ))}
              <p><span className="font-bold text-ink">Email:</span> <a className="text-grape-800 underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              <p><span className="font-bold text-ink">Facebook:</span> <a className="font-bold text-grape-800 underline underline-offset-4" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Mirpur Language Institute</a> (26K followers)</p>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/courses" className="rounded-full bg-grape-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-grape-900">See courses →</Link>
              <Link href="/contact" className="rounded-full border-2 border-grape-800 px-5 py-2.5 text-sm font-bold text-grape-800 hover:bg-white">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
