"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [raised, setRaised] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setRaised(y > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-12 max-w-[1240px] items-center justify-between rounded-full pl-2 pr-1.5 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-out-soft)] ${
          raised
            ? "bg-slab/75 shadow-[0_0_0_1px_var(--color-rule),0_8px_30px_-12px_rgb(28_30_33/0.25)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 rounded-full px-2 py-1" aria-label="Lavish Singla, back to top">
          <Monogram />
          <span className="hidden text-[0.9375rem] font-medium tracking-[-0.01em] sm:inline">Lavish Singla</span>
        </a>
        <ul className="flex items-center">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="block rounded-full px-2.5 py-1.5 text-[0.875rem] text-charcoal/75 transition-colors duration-300 hover:bg-charcoal/[0.06] hover:text-charcoal sm:px-3.5"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

/** A tiny version of the hero composition: three coloured blocks. */
function Monogram() {
  return (
    <motion.span aria-hidden className="grid h-6 w-6 grid-cols-[3fr_2fr] grid-rows-[2fr_3fr] gap-[2px]" whileHover={{ rotate: 90 }} transition={{ type: "spring", stiffness: 200, damping: 18 }}>
      <span className="row-span-2 rounded-[2px] bg-charcoal" />
      <span className="rounded-[2px] bg-ochre" />
      <span className="rounded-[2px] bg-ultramarine" />
    </motion.span>
  );
}
