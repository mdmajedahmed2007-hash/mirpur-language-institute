import Image from "next/image";
import Link from "next/link";
import { ADDRESS, EMAIL, FACEBOOK_URL, MAIN_PHONE, PHONES } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-grape-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Mirpur Language Institute logo" width={56} height={56} className="h-14 w-14 rounded-full ring-2 ring-white/30" />
            <div>
              <p className="font-display text-lg font-bold leading-tight">Mirpur Language Institute</p>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-magenta-400">Language For Life</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            Learn Today, Lead Tomorrow. Quality language education in Mirpur, Dhaka — Chinese, IELTS, Japanese, Korean, German, French, Italian, Spanish, Russian, Portuguese, Arabic and Spoken English.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-magenta-400">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            <li><Link className="text-white/80 hover:text-white" href="/courses">All Courses</Link></li>
            <li><Link className="text-white/80 hover:text-white" href="/ielts">IELTS &amp; Mock Tests</Link></li>
            <li><Link className="text-white/80 hover:text-white" href="/chinese">Chinese (HSK 1–4)</Link></li>
            <li><Link className="text-white/80 hover:text-white" href="/why-mli">Why MLI</Link></li>
            <li><Link className="text-white/80 hover:text-white" href="/admission">Admission</Link></li>
            <li><Link className="text-white/80 hover:text-white" href="/track">Track Application</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-magenta-400">Contact</h2>
          <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-white/80">
            <p>{ADDRESS}</p>
            {PHONES.map((p) => (
              <p key={p}><a className="font-bold text-white hover:text-magenta-400" href={`tel:+880${p}`}>{p}</a></p>
            ))}
            <p><a className="hover:text-white" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <p><a className="inline-flex items-center gap-2 font-bold text-white underline decoration-magenta-400 underline-offset-4" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d="M13.5 21v-7.2h2.4l.4-2.9h-2.8V9c0-.8.3-1.4 1.5-1.4h1.4V5.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8v2.9h2.5V21h3Z" /></svg>Mirpur Language Institute on Facebook</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row sm:px-6">
          <p>© 2026 Mirpur Language Institute (MLI), Mirpur, Dhaka.</p>
          <p>Language For Life — Learn Today, Lead Tomorrow.</p>
        </div>
      </div>
    </footer>
  );
}
