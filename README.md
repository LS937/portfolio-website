# Lavish Singla — portfolio

Personal site built with Next.js (App Router), Tailwind CSS v4, Motion and Lenis. No database or backend: all content lives in `src/data/profile.ts`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

- **Text, links, projects, skills:** `src/data/profile.ts`
- **Résumé PDF:** replace `public/Lavish_Singla_Resume.pdf`
- **Colours and type:** `src/app/globals.css` (`@theme` block)
- **Design rationale:** `docs/DESIGN.md`

## Deploy

Push to GitHub and import the repo on Vercel; no environment variables are needed.
