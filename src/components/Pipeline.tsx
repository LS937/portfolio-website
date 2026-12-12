"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type Stage = { name: string; detail: string };

/**
 * The deployment path from the NatWest internship. When it scrolls into view,
 * a run travels through each stage once. Press "Run again" to replay.
 */
export function Pipeline({ stages }: { stages: readonly Stage[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const started = inView || reduce;
  const step = 0.45;

  return (
    <div ref={ref} className="rounded-2xl bg-slab p-5 shadow-[0_0_0_1px_var(--color-rule)] sm:p-7">
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-[0.875rem] text-stone">Deployment path</p>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="rounded-full px-3 py-1 text-[0.8125rem] text-charcoal/75 shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-charcoal/[0.05] hover:text-charcoal"
        >
          Run again
        </button>
      </div>

      <ol key={run} className="grid grid-cols-1 gap-3 sm:grid-cols-4 sm:gap-0">
        {stages.map((s, i) => (
          <li key={s.name} className="relative flex items-start gap-4 sm:flex-col sm:gap-4">
            {/* connector */}
            <div className="relative flex shrink-0 items-center sm:w-full">
              <motion.span
                className="relative z-10 grid h-9 w-9 place-items-center rounded-full text-[0.8125rem] font-medium tabular"
                initial={reduce ? false : { backgroundColor: "#e6e6e1", color: "#6a6b68" }}
                animate={started ? { backgroundColor: "#2445a6", color: "#ffffff" } : undefined}
                transition={{ duration: 0.35, delay: reduce ? 0 : 0.2 + i * step }}
              >
                {i + 1}
              </motion.span>
              {i < stages.length - 1 && (
                <span className="absolute left-9 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-rule sm:block">
                  <motion.span
                    className="absolute inset-y-0 left-0 block bg-ultramarine"
                    initial={reduce ? false : { width: "0%" }}
                    animate={started ? { width: "100%" } : undefined}
                    transition={{ duration: step, delay: reduce ? 0 : 0.2 + i * step + 0.2, ease: "easeInOut" }}
                  />
                </span>
              )}
            </div>
            <div className="sm:pr-4">
              <p className="font-medium leading-tight">{s.name}</p>
              <p className="mt-1 text-[0.875rem] leading-snug text-stone">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
