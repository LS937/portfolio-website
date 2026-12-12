import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { Pipeline } from "@/components/Pipeline";
import { FindalMock } from "@/components/FindalMock";
import { AyurMock } from "@/components/AyurMock";
import { Contact } from "@/components/Contact";
import { LocalTime } from "@/components/LocalTime";
import { certifications, education, experience, profile, projects, skills } from "@/data/profile";

const mocks = { findal: FindalMock, ayursutra: AyurMock } as const;

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <Section id="work" title="Experience" note="Where I’ve shipped code that other teams depend on.">
          <article>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="type-heading text-[1.5rem] font-semibold">{experience.company}</h3>
              <p className="text-[0.9375rem] tabular text-stone">{experience.period}</p>
            </div>
            <p className="mt-1 text-stone">
              {experience.role}, {experience.place}
            </p>
            <p className="type-heading mt-8 max-w-[30ch] text-[clamp(1.35rem,2.2vw,1.75rem)] font-normal">
              {experience.lead}
            </p>
            <ul className="mt-8 max-w-[62ch] space-y-3">
              {experience.points.map((p) => (
                <li key={p} className="relative pl-6 text-charcoal/85">
                  <span aria-hidden className="absolute left-0 top-[0.7em] h-[5px] w-[5px] rounded-[1px] bg-ultramarine" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Pipeline stages={experience.pipeline} />
            </div>
          </article>
        </Section>

        <Section id="projects" title="Projects" note="Two AI systems, built end to end. Try the demos — they respond.">
          <div className="space-y-24 md:space-y-32">
            {projects.map((p) => {
              const Mock = mocks[p.id];
              return (
                <article key={p.id} aria-labelledby={`${p.id}-name`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 id={`${p.id}-name`} className="type-heading text-[1.5rem] font-semibold">
                      {p.name}
                    </h3>
                    {p.team && <p className="text-[0.9375rem] text-stone">Team project</p>}
                  </div>
                  <p className="type-heading mt-3 max-w-[24ch] text-[clamp(1.6rem,3vw,2.3rem)] font-normal">{p.title}</p>

                  <div className="mt-10">
                    <Mock />
                    <p className="mt-3 text-[0.8125rem] text-stone">Illustrative preview, not live data.</p>
                  </div>

                  <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
                    <p className="max-w-[60ch] text-charcoal/85">{p.description}</p>
                    <ul className="space-y-2.5 text-[0.9375rem]">
                      {p.highlights.map((h) => (
                        <li key={h} className="border-t border-rule pt-2.5 text-charcoal/85">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
                    <p className="max-w-[60ch] text-[0.875rem] leading-relaxed text-stone">
                      <span className="sr-only">Built with </span>
                      {p.stack.join(", ")}
                    </p>
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-[0.875rem] font-medium shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-charcoal hover:text-slab"
                    >
                      <GitHubIcon />
                      View source
                      <span className="sr-only">of {p.name} on GitHub</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="toolkit" title="Toolkit" note="What I reach for, grouped by where it sits in a system.">
          <dl>
            {skills.map((s) => (
              <div key={s.group} className="grid gap-x-8 gap-y-1.5 border-b border-rule py-5 first:pt-0 sm:grid-cols-[11rem_1fr]">
                <dt className="font-medium">{s.group}</dt>
                <dd className="text-charcoal/75">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="background" title="Background">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="font-medium">{education.school}</h3>
              <p className="mt-1 text-charcoal/80">{education.degree}</p>
              <p className="mt-4 flex gap-6 text-[0.9375rem] tabular text-stone">
                <span>{education.period}</span>
                <span>{education.grade}</span>
              </p>
            </div>
            <div>
              <h3 className="font-medium">Certifications</h3>
              <ul className="mt-3 divide-y divide-rule">
                {certifications.map((c) => (
                  <li key={c.title} className="py-3 first:pt-0">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="link text-charcoal">
                      {c.title}
                    </a>
                    <p className="mt-0.5 text-[0.875rem] text-stone">{c.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Contact />
      </main>

      <footer className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 pb-10 text-[0.875rem] text-stone sm:px-8">
        <p>© 2026 {profile.name}</p>
        <LocalTime />
      </footer>
    </>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}
