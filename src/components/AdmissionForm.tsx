"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { COURSES, isValidMobile, makeRef, saveLead } from "@/lib/site";

export default function AdmissionForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(COURSES[0]);
  const [batch, setBatch] = useState("Morning");
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) { setError("Please enter your full name."); return; }
    if (!isValidMobile(phone)) { setError("Please enter a valid 11-digit mobile number starting with 01 (e.g. 01309048358)."); return; }
    const ref = makeRef();
    saveLead({ ref, name: name.trim(), phone: phone.trim(), course, batch, kind: "admission", createdAt: new Date().toISOString() });
    router.push(`/admission/success?ref=${ref}`);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 ring-1 ring-grape-100 sm:p-8" noValidate>
      <h2 className="font-display text-2xl font-bold text-ink">Admission form</h2>
      <p className="mt-1 text-sm text-ink/60">Fill this in and you will get a reference number. Then call the institute to confirm your seat.</p>
      {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="adm-name" className="mb-1.5 block text-sm font-bold text-ink">Full name *</label>
          <input id="adm-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" className="w-full rounded-xl border border-grape-200 px-4 py-3 text-sm" />
        </div>
        <div>
          <label htmlFor="adm-phone" className="mb-1.5 block text-sm font-bold text-ink">Mobile number *</label>
          <input id="adm-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, "").slice(0, 11))} placeholder="01XXXXXXXXX" autoComplete="tel" inputMode="numeric" className="w-full rounded-xl border border-grape-200 px-4 py-3 text-sm" />
          <p className="mt-1 text-xs text-ink/50">11 digits, starting with 01.</p>
        </div>
        <div>
          <label htmlFor="adm-course" className="mb-1.5 block text-sm font-bold text-ink">Course *</label>
          <select id="adm-course" value={course} onChange={(e) => setCourse(e.target.value)} className="w-full rounded-xl border border-grape-200 bg-white px-4 py-3 text-sm">
            {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="adm-batch" className="mb-1.5 block text-sm font-bold text-ink">Preferred batch / time *</label>
          <select id="adm-batch" value={batch} onChange={(e) => setBatch(e.target.value)} className="w-full rounded-xl border border-grape-200 bg-white px-4 py-3 text-sm">
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
            <option>Friday &amp; Saturday</option>
            <option>Any time</option>
          </select>
        </div>
        <button type="submit" className="w-full rounded-full bg-grape-800 py-3.5 text-sm font-bold text-white hover:bg-grape-900">Submit application →</button>
        <p className="text-center text-xs leading-relaxed text-ink/50">This is a demo website. Your application is saved only in this browser and has not reached the institute. Please call 01309048358 to confirm your admission.</p>
      </div>
    </form>
  );
}
