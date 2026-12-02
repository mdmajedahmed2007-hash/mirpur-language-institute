"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { isValidMobile, makeRef, saveLead } from "@/lib/site";

export default function ContactForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) { setError("Please enter your name."); return; }
    if (!isValidMobile(phone)) { setError("Please enter a valid 11-digit mobile number starting with 01 (e.g. 01309048358)."); return; }
    if (message.trim().length < 3) { setError("Please write a short message."); return; }
    const ref = makeRef();
    saveLead({ ref, name: name.trim(), phone: phone.trim(), course: "General enquiry", message: message.trim(), kind: "contact", createdAt: new Date().toISOString() });
    router.push(`/admission/success?ref=${ref}`);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 ring-1 ring-grape-100 sm:p-8" noValidate>
      <h2 className="font-display text-2xl font-bold text-ink">Send a message</h2>
      <p className="mt-1 text-sm text-ink/60">We will save your message in this browser and give you a reference number. For a quick answer, call the institute directly.</p>
      {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="ct-name" className="mb-1.5 block text-sm font-bold text-ink">Your name *</label>
          <input id="ct-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" className="w-full rounded-xl border border-grape-200 px-4 py-3 text-sm" />
        </div>
        <div>
          <label htmlFor="ct-phone" className="mb-1.5 block text-sm font-bold text-ink">Mobile number *</label>
          <input id="ct-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, "").slice(0, 11))} placeholder="01XXXXXXXXX" autoComplete="tel" inputMode="numeric" className="w-full rounded-xl border border-grape-200 px-4 py-3 text-sm" />
        </div>
        <div>
          <label htmlFor="ct-message" className="mb-1.5 block text-sm font-bold text-ink">Message *</label>
          <textarea id="ct-message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask about a course, batch timing, fees…" rows={4} className="w-full rounded-xl border border-grape-200 px-4 py-3 text-sm" />
        </div>
        <button type="submit" className="w-full rounded-full bg-grape-800 py-3.5 text-sm font-bold text-white hover:bg-grape-900">Send message →</button>
        <p className="text-center text-xs leading-relaxed text-ink/50">This is a demo website. Your message is saved only in this browser and has not reached the institute.</p>
      </div>
    </form>
  );
}
