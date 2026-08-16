"use client";

import { useEffect, useState } from "react";

const STORAGE_PREFIX = "sinirlarin-otesinde:gunluk:";

export default function DailyNote({
  slug,
  question,
  placeholder,
  savedLabel,
}: {
  slug: string;
  question: string;
  placeholder: string;
  savedLabel: string;
}) {
  const [value, setValue] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValue(localStorage.getItem(`${STORAGE_PREFIX}${slug}`) ?? "");
    } catch {
      // localStorage unavailable — note stays in memory only.
    }
  }, [slug]);

  function handleChange(next: string) {
    setValue(next);
    try {
      localStorage.setItem(`${STORAGE_PREFIX}${slug}`, next);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } catch {
      // localStorage unavailable — note stays in memory only.
    }
  }

  return (
    <div className="mt-6 rounded-2xl border border-line bg-stone-deep/60 p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">
        {question}
      </p>
      <textarea
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        placeholder={placeholder}
        rows={4}
        className="mt-4 w-full resize-y rounded-xl border border-line bg-white/60 p-4 text-sm leading-relaxed text-ink placeholder:text-ink-soft/50 focus:border-moss focus:outline-none"
      />
      <p
        aria-live="polite"
        className={`mt-2 text-xs text-moss transition-opacity ${saved ? "opacity-100" : "opacity-0"}`}
      >
        {savedLabel}
      </p>
    </div>
  );
}
