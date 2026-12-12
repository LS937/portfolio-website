"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * Hero composition: coloured blocks in the spirit of Le Corbusier's polychromy
 * on Chandigarh's concrete. Grid lines are [colStart, colEnd, rowStart, rowEnd]
 * on an 8 × 10 grid. Click to rearrange the colours.
 */
const blocks = [
  { area: [1, 4, 1, 7], depth: 0.6, from: "top" },
  { area: [4, 9, 1, 4], depth: 1.0, from: "right" },
  { area: [4, 7, 4, 7], depth: 1.4, from: "left" },
  { area: [7, 9, 4, 6], depth: 1.8, from: "top" },
  { area: [7, 9, 6, 7], depth: 2.2, from: "left" },
  { area: [1, 3, 7, 11], depth: 0.8, from: "bottom" },
  { area: [3, 9, 7, 9], depth: 1.2, from: "right" },
  { area: [3, 5, 9, 11], depth: 1.6, from: "bottom" },
  { area: [5, 9, 9, 11], depth: 1.0, from: "left", disc: true },
] as const;

const palettes = [
  ["#1c1e21", "#f1f1ed", "#2445a6", "#e2a62e", "#c4392a", "#f1f1ed", "#cfcfc8", "#1c1e21", "#f1f1ed"],
  ["#2445a6", "#cfcfc8", "#e2a62e", "#1c1e21", "#f1f1ed", "#c4392a", "#f1f1ed", "#e2a62e", "#1c1e21"],
  ["#f1f1ed", "#c4392a", "#1c1e21", "#f1f1ed", "#2445a6", "#1c1e21", "#e2a62e", "#cfcfc8", "#2445a6"],
];

const discColour = ["#c4392a", "#e2a62e", "#f1f1ed"];

const clipFrom: Record<string, string> = {
  top: "inset(0% 0% 100% 0% round 4px)",
  bottom: "inset(100% 0% 0% 0% round 4px)",
  left: "inset(0% 100% 0% 0% round 4px)",
  right: "inset(0% 0% 0% 100% round 4px)",
};

export function Composition({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const [palette, setPalette] = useState(0);

  // Pointer parallax: normalised -0.5..0.5, softened with a spring.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });

  // Scroll: blocks drift apart slightly as the hero leaves the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const spread = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <button
      ref={ref}
      type="button"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={() => setPalette((p) => (p + 1) % palettes.length)}
      aria-label="Decorative composition of coloured blocks. Press to rearrange the colours."
      className={`group relative grid aspect-[4/5] w-full cursor-pointer grid-cols-8 grid-rows-10 gap-[6px] rounded-md ${className}`}
    >
      {blocks.map((b, i) => (
        <Block
          key={i}
          index={i}
          area={b.area}
          depth={b.depth}
          from={b.from}
          disc={"disc" in b && b.disc}
          colour={palettes[palette][i]}
          discColour={discColour[palette]}
          sx={sx}
          sy={sy}
          spread={spread}
          reduce={!!reduce}
        />
      ))}
    </button>
  );
}

type BlockProps = {
  index: number;
  area: readonly [number, number, number, number];
  depth: number;
  from: string;
  disc: boolean;
  colour: string;
  discColour: string;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  spread: MotionValue<number>;
  reduce: boolean;
};

function Block({ index, area, depth, from, disc, colour, discColour, sx, sy, spread, reduce }: BlockProps) {
  const [c1, c2, r1, r2] = area;
  // Direction from the composition's centre, used for the scroll spread.
  const cx = (c1 + c2) / 2 - 5;
  const cy = (r1 + r2) / 2 - 6;

  const x = useTransform(() => (reduce ? 0 : sx.get() * depth * 14 + spread.get() * cx * 6));
  const y = useTransform(() => (reduce ? 0 : sy.get() * depth * 14 + spread.get() * cy * 6));

  return (
    <motion.span
      aria-hidden
      className="relative block overflow-hidden rounded-[4px] transition-colors duration-700 ease-[var(--ease-out-soft)]"
      style={{ gridColumn: `${c1} / ${c2}`, gridRow: `${r1} / ${r2}`, backgroundColor: colour, x, y }}
      initial={reduce ? false : { clipPath: clipFrom[from] }}
      animate={{ clipPath: "inset(0% 0% 0% 0% round 4px)" }}
      transition={{ duration: 1.1, delay: 0.25 + index * 0.08, ease: [0.76, 0, 0.24, 1] }}
    >
      {disc && (
        <motion.span
          className="absolute right-[14%] top-1/2 aspect-square h-[62%] -translate-y-1/2 rounded-full transition-colors duration-700"
          style={{ backgroundColor: discColour }}
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: 1.3 }}
        />
      )}
    </motion.span>
  );
}
