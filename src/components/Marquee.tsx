import { LANGUAGES } from "@/lib/site";

export default function Marquee() {
  const items = [...LANGUAGES, ...LANGUAGES];
  return (
    <div className="overflow-hidden border-y-4 border-magenta-600 bg-grape-800 py-3" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {items.map((lang, i) => (
          <span key={i} className="flex items-center gap-8 text-sm font-extrabold uppercase tracking-[0.2em] text-white">
            {lang} <span className="text-magenta-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
