"use client";

import { useEffect, useRef, useState } from "react";

type Prompt = { area: string; question: string };

const STORAGE_PREFIX = "sinirlarin-otesinde:journal:";

export default function JournalForm({
  prompts,
  placeholder,
  savedLabel,
}: {
  prompts: Prompt[];
  placeholder: string;
  savedLabel: string;
}) {
  const [values, setValues] = useState<string[]>(() => prompts.map(() => ""));
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Reads browser-only storage after mount to hydrate the form; the
    // resulting setState is the intended effect, not incidental derived state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValues(
      prompts.map((_, index) => {
        try {
          return localStorage.getItem(`${STORAGE_PREFIX}${index}`) ?? "";
        } catch {
          return "";
        }
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleChange(index: number, value: string) {
    setValues((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });

    try {
      localStorage.setItem(`${STORAGE_PREFIX}${index}`, value);
      setSavedAt(index);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setSavedAt(null), 1500);
    } catch {
      // localStorage unavailable (private mode, disabled) — entry stays in memory only.
    }
  }

  return (
    <div className="space-y-10">
      {prompts.map((prompt, index) => (
        <div key={prompt.area}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">
            {prompt.area}
          </p>
          <h2 className="mt-2 font-display text-xl text-ink sm:text-2xl">
            {prompt.question}
          </h2>
          <textarea
            value={values[index] ?? ""}
            onChange={(event) => handleChange(index, event.target.value)}
            placeholder={placeholder}
            rows={4}
            className="mt-4 w-full resize-y rounded-2xl border border-line bg-white/60 p-4 text-sm leading-relaxed text-ink placeholder:text-ink-soft/50 focus:border-moss focus:outline-none"
          />
          <p
            aria-live="polite"
            className={`mt-2 text-xs text-moss transition-opacity ${
              savedAt === index ? "opacity-100" : "opacity-0"
            }`}
          >
            {savedLabel}
          </p>
        </div>
      ))}
    </div>
  );
}
