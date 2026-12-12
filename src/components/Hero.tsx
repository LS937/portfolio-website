"use client";

import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/profile";
import { Composition } from "./Composition";
import { StreamText } from "./StreamText";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: "105%" },
          animate: { y: "0%" },
          transition: { duration: 1.1, delay, ease },
        };

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        };

  return (
    <section
      id="top"
      className="mx-auto grid min-h-[100svh] max-w-[1240px] grid-cols-1 content-center gap-x-10 gap-y-14 px-5 pb-16 pt-28 sm:px-8 md:grid-cols-12 md:items-end lg:pb-24"
    >
      <div className="md:col-span-7 lg:col-span-7">
        <h1 className="type-display text-[clamp(3.6rem,13vw,10rem)] font-semibold">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" {...rise(0.1)}>
              {profile.firstName}
            </motion.span>
          </span>
          <span className="-mt-[0.06em] block overflow-hidden pb-[0.08em]">
            <motion.span className="block" {...rise(0.22)}>
              {profile.lastName}
            </motion.span>
          </span>
        </h1>

        <p className="type-heading mt-8 max-w-[22ch] text-[clamp(1.5rem,2.6vw,2.15rem)] font-normal text-charcoal sm:max-w-[26ch]">
          <StreamText text={profile.intro} delay={reduce ? 0 : 1100} />
        </p>

        <motion.p {...fade(1.4)} className="mt-6 max-w-[54ch] text-stone">
          {profile.summary}
        </motion.p>

        <motion.div {...fade(1.55)} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex h-12 items-center rounded-full bg-charcoal px-6 text-[0.9375rem] font-medium text-slab transition-[background-color,transform] duration-300 hover:bg-ultramarine active:scale-[0.98]"
          >
            See projects
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-12 items-center rounded-full px-6 text-[0.9375rem] font-medium shadow-[inset_0_0_0_1px_var(--color-rule)] transition-[background-color,transform] duration-300 hover:bg-charcoal/[0.05] active:scale-[0.98]"
          >
            Email me
          </a>
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener"
            className="link text-[0.9375rem] text-charcoal/80 sm:ml-2"
          >
            Résumé (PDF)
          </a>
        </motion.div>
      </div>

      <div className="w-full max-w-[260px] justify-self-end sm:max-w-[340px] md:col-span-5 md:max-w-none lg:col-span-5 lg:pl-8">
        <Composition />
      </div>
    </section>
  );
}
