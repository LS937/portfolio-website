"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-[1240px] px-5 sm:px-8">
      <div className="border-t border-rule pb-16 pt-20 md:pb-20 md:pt-28">
        <h2 id="contact-title" className="type-display max-w-[12ch] text-[clamp(2.8rem,8vw,6.5rem)] font-semibold">
          Let’s talk about what you’re building.
        </h2>
        <p className="mt-6 max-w-[52ch] text-stone">
          Open to software engineering roles and internships. Email is the fastest way to reach me.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="type-heading break-all text-[clamp(1.25rem,3vw,2rem)] font-medium text-ultramarine underline decoration-ultramarine/30 decoration-1 underline-offset-[0.2em] transition-colors hover:decoration-ultramarine"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="relative inline-flex h-10 min-w-[7.5rem] items-center justify-center overflow-hidden rounded-full px-4 text-[0.875rem] shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-charcoal/[0.05]"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={copied ? "done" : "idle"}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              >
                {copied ? "Copied" : "Copy email"}
              </motion.span>
            </AnimatePresence>
          </button>
          <span role="status" className="sr-only">
            {copied ? "Email address copied to clipboard" : ""}
          </span>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem]">
          <li>
            <a className="link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="link" href={profile.links.resume} target="_blank" rel="noopener">
              Résumé (PDF)
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
