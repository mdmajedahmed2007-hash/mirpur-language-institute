"use client";
import { useState } from "react";
import Link from "next/link";
import { findLead, MAIN_PHONE, type Lead } from "@/lib/site";

export default function TrackPage() {
  const [ref, setRef] = useState("");
  const [result, setResult] = useState<Lead | null | "not-found" | null>(null);

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = ref.trim();
    if (!trimmed) return;
    setResult(findLead(trimmed) ?? "not-found");
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-magenta-600">Track application</p>
        <h1 className="mt-2 font-display text-4xl font-black tracking-tight text-ink">Check your application status</h1>
        <p className="mx-auto mt-3 max-w-xl text-ink/65">Enter the reference number you received after applying — for example, MLI-2026-1234. Applications are saved only in this browser.</p>
      </div>

      <form onSubmit={onSearch} className="mx-auto mt-8 flex max-w-xl gap-2">
        <label htmlFor="track-ref" className="sr-only">Reference number</label>
        <input id="track-ref" type="text" value={ref} onChange={(e) => setRef(e.target.value.toUpperCase())} placeholder="MLI-2026-XXXX" className="min-w-0 flex-1 rounded-full border border-grape-200 px-5 py-3.5 text-sm font-bold uppercase tracking-wide" />
        <button type="submit" className="shrink-0 rounded-full bg-grape-800 px-6 py-3.5 text-sm font-bold text-white hover:bg-grape-900">Search</button>
      </form>

      {result === "not-found" && (
        <div className="mx-auto mt-8 max-w-xl rounded-3xl bg-amber-50 px-6 py-6 text-center ring-1 ring-amber-200">
          <p className="font-display text-xl font-bold text-amber-900">Not found in this browser</p>
          <p className="mt-2 text-sm leading-relaxed text-amber-800">No application with this reference is saved in this browser. It may have been submitted in a different browser, or the saved data was cleared. Please call <a className="font-bold underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> to check your admission.</p>
        </div>
      )}

      {result && result !== "not-found" && (
        <div className="mx-auto mt-8 max-w-xl rounded-3xl bg-white p-6 ring-1 ring-grape-100 sm:p-8">
          <p className="text-center text-xs font-extrabold uppercase tracking-[0.2em] text-magenta-600">Application found</p>
          <p className="mt-2 text-center font-display text-2xl font-black text-grape-800">{result.ref}</p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-grape-50 pb-3"><dt className="font-bold text-ink/60">Name</dt><dd className="font-bold text-ink">{result.name}</dd></div>
            <div className="flex justify-between gap-4 border-b border-grape-50 pb-3"><dt className="font-bold text-ink/60">Mobile</dt><dd className="font-bold text-ink">{result.phone}</dd></div>
            <div className="flex justify-between gap-4 border-b border-grape-50 pb-3"><dt className="font-bold text-ink/60">Course</dt><dd className="font-bold text-ink">{result.course}</dd></div>
            {result.batch && <div className="flex justify-between gap-4 border-b border-grape-50 pb-3"><dt className="font-bold text-ink/60">Preferred batch</dt><dd className="font-bold text-ink">{result.batch}</dd></div>}
            {result.message && <div className="flex justify-between gap-4 border-b border-grape-50 pb-3"><dt className="font-bold text-ink/60">Message</dt><dd className="text-right font-bold text-ink">{result.message}</dd></div>}
            <div className="flex justify-between gap-4"><dt className="font-bold text-ink/60">Status</dt><dd className="font-bold text-grape-800">Saved in this browser (demo)</dd></div>
          </dl>
          <p className="mt-6 rounded-2xl bg-lilac px-4 py-3 text-center text-xs font-semibold leading-relaxed text-ink/70">This is a demo website — the application has not reached the institute. Call <a className="font-bold text-grape-800 underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> to confirm your admission.</p>
        </div>
      )}

      <p className="mt-8 text-center text-sm text-ink/60">Lost your reference? Call <a className="font-bold text-grape-800 underline underline-offset-4" href={`tel:+880${MAIN_PHONE}`}>{MAIN_PHONE}</a> or <Link className="font-bold text-grape-800 underline underline-offset-4" href="/admission">apply again</Link>.</p>
    </section>
  );
}
