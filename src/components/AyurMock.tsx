"use client";

import { useState } from "react";
import { motion } from "motion/react";

const days = [
  { day: 1, therapy: "Snehana", note: "Internal oleation, morning" },
  { day: 2, therapy: "Snehana", note: "Dose adjusted after review" },
  { day: 3, therapy: "Swedana", note: "Herbal steam, 20 minutes" },
  { day: 4, therapy: "Virechana", note: "Supervised, light diet after" },
  { day: 5, therapy: "Rest", note: "Follow-up and patient feedback" },
];

/** An illustrative AyurSutra plan. Patients tick off days; progress updates. */
export function AyurMock() {
  const [done, setDone] = useState<number[]>([1, 2]);
  const toggle = (d: number) => setDone((s) => (s.includes(d) ? s.filter((x) => x !== d) : [...s, d]));
  const progress = done.length / days.length;

  return (
    <div className="overflow-hidden rounded-2xl bg-slab shadow-[0_0_0_1px_var(--color-rule),0_30px_60px_-40px_rgb(28_30_33/0.45)]">
      <div className="border-b border-rule px-5 py-4 sm:px-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-[0.875rem] font-medium">Five-day plan</p>
          <p className="text-[0.8125rem] tabular text-stone">
            {done.length} of {days.length} days done
          </p>
        </div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-charcoal/[0.08]">
          <motion.div
            className="h-full rounded-full bg-ochre"
            animate={{ width: `${progress * 100}%` }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          />
        </div>
      </div>
      <ul className="divide-y divide-rule">
        {days.map((d) => {
          const isDone = done.includes(d.day);
          return (
            <li key={d.day}>
              <button
                type="button"
                onClick={() => toggle(d.day)}
                aria-pressed={isDone}
                className="flex w-full items-center gap-4 px-5 py-3 text-left transition-colors hover:bg-charcoal/[0.03] sm:px-6"
              >
                <span className="w-12 shrink-0 text-[0.8125rem] tabular text-stone">Day {d.day}</span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[0.9375rem] font-medium transition-colors ${isDone ? "text-stone line-through decoration-charcoal/30" : ""}`}>
                    {d.therapy}
                  </span>
                  <span className="block truncate text-[0.8125rem] text-stone">{d.note}</span>
                </span>
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                    isDone ? "bg-ochre text-charcoal" : "shadow-[inset_0_0_0_1.5px_var(--color-rule)]"
                  }`}
                  aria-hidden
                >
                  {isDone && (
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2.5 6.2 5 8.5l4.5-5" />
                    </svg>
                  )}
                </span>
                <span className="sr-only">{isDone ? "Mark as not done" : "Mark as done"}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
