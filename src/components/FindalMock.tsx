"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { StreamText } from "./StreamText";

const steps = ["Recalled your budget and past picks", "Gathered 14 reviews", "Ranked 6 laptops on weighted fit"];

const answer =
  "For long battery life under ₹90k, the ThinkPad T14s fits best: it scores highest on battery and keyboard, and it matches the light setup you said you prefer.";

/** An illustrative Findal conversation: reasoning steps appear, then the answer streams. */
export function FindalMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const active = inView || !!reduce;

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl bg-slab shadow-[0_0_0_1px_var(--color-rule),0_30px_60px_-40px_rgb(28_30_33/0.45)]"
    >
      <div className="flex items-center justify-between border-b border-rule px-5 py-3">
        <p className="text-[0.875rem] font-medium">Findal</p>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="rounded-full px-3 py-1 text-[0.8125rem] text-charcoal/75 shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-charcoal/[0.05] hover:text-charcoal"
        >
          Replay
        </button>
      </div>

      <div key={run} className="space-y-5 px-5 py-6 sm:px-6">
        <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-charcoal px-4 py-2.5 text-[0.9375rem] leading-snug text-slab">
          Which laptop should I get for college? Battery life matters most.
        </div>

        <ul className="space-y-1.5" aria-label="Reasoning steps">
          {steps.map((s, i) => (
            <motion.li
              key={s}
              className="flex items-center gap-2.5 text-[0.875rem] text-stone"
              initial={reduce ? false : { opacity: 0, x: -6 }}
              animate={active ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.4, delay: reduce ? 0 : 0.3 + i * 0.55 }}
            >
              <Tick active={active} delay={reduce ? 0 : 0.55 + i * 0.55} />
              {s}
            </motion.li>
          ))}
        </ul>

        <p className="min-h-[6.5rem] text-[0.9375rem] leading-relaxed sm:min-h-[5rem]">
          <StreamText text={answer} active={active} delay={reduce ? 0 : 2100} runKey={run} />
        </p>
      </div>
    </div>
  );
}

function Tick({ active, delay }: { active: boolean; delay: number }) {
  return (
    <span className="relative grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ultramarine/12">
      <AnimatePresence>
        {active && (
          <motion.svg
            viewBox="0 0 12 12"
            className="h-2.5 w-2.5 text-ultramarine"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M2.5 6.2 5 8.5l4.5-5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay }}
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </span>
  );
}
