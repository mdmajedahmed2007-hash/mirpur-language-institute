"use client";
import { useEffect, useState } from "react";

const WORDS = ["Chinese", "Japanese", "Korean", "German", "French"];

/** Rotating hero word. Swaps on a timer (JS); without JS the first word stays visible. */
export default function Rotator() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span key={index} className="rotator-word text-grape-700">
      {WORDS[index]}
    </span>
  );
}
