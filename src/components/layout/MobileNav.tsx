"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

export default function MobileNav({
  labels,
}: {
  labels: {
    approaches: string;
    dailyPractice: string;
    journal: string;
    contact: string;
    close: string;
    open: string;
  };
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
      >
        <span className="sr-only">{open ? labels.close : labels.open}</span>
        <span
          aria-hidden
          className={`h-px w-5 bg-ink transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
        />
        <span
          aria-hidden
          className={`h-px w-5 bg-ink transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
        />
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className="absolute inset-x-0 top-full border-b border-line bg-stone px-6 py-6 shadow-sm"
        >
          <nav className="flex flex-col gap-4 text-base text-ink-soft">
            <a href="#approaches" onClick={() => setOpen(false)} className="hover:text-ink">
              {labels.approaches}
            </a>
            <Link
              href="/gunluk-farkindalik-ve-donusum"
              onClick={() => setOpen(false)}
              className="hover:text-ink"
            >
              {labels.dailyPractice}
            </Link>
            <Link href="/kesif-defteri" onClick={() => setOpen(false)} className="hover:text-ink">
              {labels.journal}
            </Link>
            <Link href="/iletisim" onClick={() => setOpen(false)} className="hover:text-ink">
              {labels.contact}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
