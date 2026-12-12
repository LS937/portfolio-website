# Design plan

## Subject, audience, job
- **Subject:** Lavish Singla — final-year ECE student at PEC Chandigarh who builds backend systems, deployment pipelines (NatWest Group internship) and AI agents (Findal, AyurSutra).
- **Audience:** recruiters and engineering leads skimming for 30–90 seconds.
- **Primary job:** in one screen, say who he is and what he builds; in one scroll, prove it with the internship and two projects; make contact one click.

## Concept: "Chandigarh modern"
Chandigarh is Le Corbusier's city. Its civic buildings are raw concrete with a few
blocks of pure colour (ultramarine, ochre, red) set into them. The site borrows that:
a calm concrete-grey page, charcoal type, and colour used only in small, deliberate
blocks — the way a well-run system keeps complexity contained.

The one bold element is the hero composition: a grid of coloured blocks in
Modulor-like proportions that assemble on load and drift gently with the pointer and
scroll. Everything else stays quiet.

## Tokens
| Name      | Hex       | Role |
|-----------|-----------|------|
| Concrete  | `#E6E6E1` | page background |
| Slab      | `#F1F1ED` | raised surfaces (mocks) |
| Charcoal  | `#1C1E21` | text, dark blocks |
| Stone     | `#6A6B68` | secondary text |
| Ultramarine | `#2445A6` | the one interactive accent: links, focus, highlights |
| Ochre     | `#E2A62E` | composition only |
| Signal red| `#C4392A` | composition only |

**Type:** Archivo (variable, weight + width axes), one family throughout.
Display set wide (`wdth 115`) and tight; body at normal width, 17px / 1.6.
Scale ≈ 1.333 (perfect fourth): 14 · 17 · 22 · 29 · 39 · 52 · hero clamp(56→160px).
Sentence case everywhere; no all-caps eyebrows, no monospace labels.

**Layout:** left-aligned 12-column grid, max 1240px. Each section: a short heading in
the left 4 columns (sticky on desktop), content in the right 8. Mobile collapses to one column.

```
┌───────────────────────────────────────────────┐
│ LS                     Work Projects Skills ✉ │
│                                               │
│ Lavish                        ┌──┬─────┬─┐    │
│ Singla                        │██│     │▓│    │
│ I build backend systems…▌     ├──┴──┬──┴─┤    │
│ [See projects] [Email me]     │     │ ▒▒ │    │
│                               └─────┴────┘    │
├───────────────────────────────────────────────┤
│ Experience     │ NatWest Group  · pipeline viz │
│ Projects       │ Findal (streaming chat mock)  │
│                │ AyurSutra (schedule mock)     │
│ Toolkit        │ grouped rows                  │
│ Background     │ education + certifications    │
│ Contact        │ big email, copy on click      │
└───────────────────────────────────────────────┘
```

## Motion (Motion library + Lenis smooth scroll)
1. Hero: one orchestrated load — blocks unfold in sequence, the intro line streams in token by token (a nod to Findal's SSE streaming).
2. Experience: the deployment pipeline lights up stage by stage once, when it enters view.
3. Findal mock streams its answer once when it enters view; replay on click.
4. Responses to actions: copy-email confirmation, nav background on scroll.
All motion is disabled under `prefers-reduced-motion`.

## What was left out, on purpose
Phone number, CS-fundamentals list, a blog, testimonials, a database, dark-mode toggle,
skill percentage bars — none of them help a recruiter decide faster.

## Revisions after review against the brief
- First idea was a dark page with a neon accent — the most common developer-portfolio
  look. Replaced with the concrete + Corbusier palette, which comes from his own city.
- Dropped numbered "01 / 02" section markers: sections aren't a sequence.
- Dropped fade-up-on-every-section; motion is limited to the four moments above.
