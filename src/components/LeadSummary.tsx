"use client";
import { useEffect, useState } from "react";
import { findLead, type Lead } from "@/lib/site";

export default function LeadSummary({ reference }: { reference: string }) {
  const [lead, setLead] = useState<Lead | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (reference) setLead(findLead(reference));
    setLoaded(true);
  }, [reference]);

  if (!loaded) return null;
  if (!lead) {
    return (
      <p className="mx-auto mt-6 max-w-md rounded-2xl bg-amber-50 px-5 py-4 text-sm font-semibold text-amber-800">
        We could not find this reference in this browser — it may have been submitted in a different browser or the saved data was cleared. Your reference number above is still valid; call the institute to confirm.
      </p>
    );
  }
  return (
    <dl className="mx-auto mt-6 max-w-md space-y-2 rounded-2xl border border-grape-100 px-6 py-5 text-left text-sm">
      <div className="flex justify-between gap-4"><dt className="font-bold text-ink/60">Name</dt><dd className="font-bold text-ink">{lead.name}</dd></div>
      <div className="flex justify-between gap-4"><dt className="font-bold text-ink/60">Mobile</dt><dd className="font-bold text-ink">{lead.phone}</dd></div>
      <div className="flex justify-between gap-4"><dt className="font-bold text-ink/60">Course</dt><dd className="font-bold text-ink">{lead.course}</dd></div>
      {lead.batch && <div className="flex justify-between gap-4"><dt className="font-bold text-ink/60">Preferred batch</dt><dd className="font-bold text-ink">{lead.batch}</dd></div>}
      {lead.message && <div className="flex justify-between gap-4"><dt className="font-bold text-ink/60">Message</dt><dd className="text-right font-bold text-ink">{lead.message}</dd></div>}
    </dl>
  );
}
