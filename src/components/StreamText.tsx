"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";

type Props = {
  text: string;
  /** Delay before the first token, in ms. */
  delay?: number;
  /** Start streaming only when true (e.g. when scrolled into view). */
  active?: boolean;
  /** Changing this key restarts the stream. */
  runKey?: number;
  className?: string;
  onDone?: () => void;
};

/**
 * Reveals text token by token, the way a model streams over Server-Sent Events.
 * All tokens are laid out from the start (invisible), so nothing reflows while it streams.
 */
export function StreamText({ text, delay = 0, active = true, runKey = 0, className, onDone }: Props) {
  const reduce = useReducedMotion();
  const tokens = useMemo(() => text.match(/\S+\s*/g) ?? [], [text]);
  // Progress is tagged with the run it belongs to, so a new run starts from zero without a reset.
  const [progress, setProgress] = useState({ run: runKey, count: 0 });
  const shown = reduce ? tokens.length : progress.run === runKey ? progress.count : 0;

  useEffect(() => {
    if (!active || reduce) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setProgress({ run: runKey, count: i });
      if (i >= tokens.length) {
        onDone?.();
        return;
      }
      // Uneven cadence reads as "live"; longer pause after punctuation.
      const prev = tokens[i - 1];
      const pause = /[.,:;]\s*$/.test(prev) ? 180 : 0;
      timer = setTimeout(tick, 38 + ((i * 37) % 50) + pause);
    };
    timer = setTimeout(tick, delay);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduce, tokens, delay, runKey]);

  const streaming = active && !reduce && shown < tokens.length;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {tokens.map((t, i) => (
          <span key={i}>
            <span
              className="transition-[opacity,filter] duration-500 ease-[var(--ease-out-soft)]"
              style={{ opacity: i < shown ? 1 : 0, filter: i < shown ? "blur(0)" : "blur(4px)" }}
            >
              {t.trimEnd()}
            </span>
            {streaming && i === shown - 1 && <span className="caret" />}
            {t.slice(t.trimEnd().length)}
          </span>
        ))}
        {streaming && shown === 0 && <span className="caret" />}
      </span>
    </span>
  );
}
