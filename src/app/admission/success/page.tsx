import Link from "next/link";
import LeadSummary from "@/components/LeadSummary";
import { MAIN_PHONE } from "@/lib/site";

export const metadata = { title: "Application Received — Mirpur Language Institute" };

export default function SuccessPage({ searchParams }: { searchParams: { ref?: string } }) {
  const ref = searchParams?.ref ?? "";
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="rounded-[2rem] bg-white p-6 text-center ring-1 ring-grape-100 sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-grape-100 text-3xl text-grape-800" aria-hidden="true">✓</span>
        <h1 className="mt-5 font-display text-3xl font-black tracking-tight text-ink sm:text-4xl">Application received</h1>
        <p className="mt-2 text-ink/65">Thank you — your application has been saved. Keep your reference number safe.</p>

        <div className="mx-auto mt-8 max-w-md rounded-2xl bg-lilac px-6 py-5">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-magenta-600">Your reference number</p>
          <p className="mt-2 font-display text-3xl font-black tracking-wide text-grape-800">{ref || "—"}</p>
        </div>

        <LeadSummary reference={ref} />

        <div className="mx-auto mt-8 max-w-xl rounded-2xl border-2 border-dashed border-magenta-400 bg-magenta-600/5 px-6 py-5 text-left">
          <p className="text-sm font-bold leading-relaxed text-ink">This is a demo website. Your application is saved only in this browser and has not reached the institute. Please call {MAIN_PHONE} to confirm your admission.</p>
          <p className="mt-3 text-sm font-bold leading-relaxed text-ink">এটি একটি ডেমো ওয়েবসাইট। আপনার আবেদন শুধু এই ব্রাউজারে সংরক্ষিত হয়েছে, প্রতিষ্ঠানে পৌঁছায়নি। ভর্তি নিশ্চিত করতে {MAIN_PHONE} নম্বরে কল করুন।</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`tel:+880${MAIN_PHONE}`} className="rounded-full bg-grape-800 px-6 py-3 text-sm font-bold text-white hover:bg-grape-900">Call {MAIN_PHONE}</a>
          <Link href="/track" className="rounded-full border-2 border-grape-800 px-6 py-3 text-sm font-bold text-grape-800 hover:bg-grape-50">Track application</Link>
          <Link href="/" className="rounded-full border-2 border-grape-200 px-6 py-3 text-sm font-bold text-ink/70 hover:bg-grape-50">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
