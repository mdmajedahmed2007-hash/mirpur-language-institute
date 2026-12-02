export const PHONES = ["01309048358", "01309048357", "01631879765"];
export const MAIN_PHONE = "01309048358";
export const EMAIL = "mlibd.edu2017@gmail.com";
export const ADDRESS = "741, West Shewrapara, Mirpur, Dhaka 1216";
export const FACEBOOK_URL =
  "https://www.facebook.com/p/Mirpur-Language-Institute-61569703654045/";
export const LEADS_KEY = "mli_leads";

export type Lead = {
  ref: string;
  name: string;
  phone: string;
  course: string;
  batch?: string;
  message?: string;
  kind: "admission" | "contact";
  createdAt: string;
};

export function makeRef(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `MLI-2026-${n}`;
}

export function isValidMobile(mobile: string): boolean {
  return /^01[3-9]\d{8}$/.test(mobile.trim());
}

export function saveLead(lead: Lead): void {
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    const list: Lead[] = raw ? JSON.parse(raw) : [];
    list.push(lead);
    localStorage.setItem(LEADS_KEY, JSON.stringify(list));
  } catch {
    // localStorage unavailable — the form still redirects with the ref.
  }
}

export function findLead(ref: string): Lead | null {
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    const list: Lead[] = raw ? JSON.parse(raw) : [];
    return list.find((l) => l.ref.toLowerCase() === ref.trim().toLowerCase()) ?? null;
  } catch {
    return null;
  }
}

export const COURSES = [
  "Chinese (HSK)",
  "IELTS",
  "Japanese",
  "Korean",
  "German",
  "French",
  "Italian",
  "Spanish",
  "Russian",
  "Portuguese",
  "Arabic",
  "Spoken English",
];

export const LANGUAGES = [
  "Chinese",
  "IELTS English",
  "Japanese",
  "Korean",
  "German",
  "French",
  "Italian",
  "Spanish",
  "Russian",
  "Portuguese",
  "Arabic",
  "Spoken English",
];
