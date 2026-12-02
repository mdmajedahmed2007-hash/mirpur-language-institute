import ContactForm from "@/components/ContactForm";
import { ADDRESS, EMAIL, FACEBOOK_URL, MAIN_PHONE, PHONES } from "@/lib/site";

export const metadata = { title: "Contact — 741, West Shewrapara, Mirpur, Dhaka" };

export default function ContactPage() {
  return (
    <>
      <section className="bg-grape-950 px-4 py-16 text-white sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-400">Contact</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">Talk to us</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">Questions about a course, batch timing or fees? Call, email or send a message — or visit the institute in West Shewrapara, Mirpur.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <div className="rounded-3xl bg-lilac p-6">
              <h2 className="font-display text-xl font-bold text-ink">Visit</h2>
              <address className="mt-2 text-sm not-italic leading-relaxed text-ink/70">{ADDRESS}</address>
            </div>
            <div className="rounded-3xl bg-white p-6 ring-1 ring-grape-100">
              <h2 className="font-display text-xl font-bold text-ink">Call</h2>
              <ul className="mt-2 space-y-1.5">
                {PHONES.map((p) => (
                  <li key={p}><a className="text-sm font-bold text-grape-800 underline underline-offset-4" href={`tel:+880${p}`}>{p}</a></li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-ink/50">Main number: {MAIN_PHONE}</p>
            </div>
            <div className="rounded-3xl bg-white p-6 ring-1 ring-grape-100">
              <h2 className="font-display text-xl font-bold text-ink">Email &amp; Facebook</h2>
              <p className="mt-2 text-sm"><a className="font-bold text-grape-800 underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              <p className="mt-2 text-sm"><a className="font-bold text-grape-800 underline underline-offset-4" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Mirpur Language Institute on Facebook</a> — 26K followers</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
