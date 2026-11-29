# Athavan V — AI Engineer Portfolio

Personal engineering portfolio built with React 19, TypeScript, Vite 8, Tailwind CSS v4, and Framer Motion.

## Local Development

```bash
npm install
npm run dev       # Start dev server at http://localhost:5173
npm run lint      # Run oxlint static analysis
npm run build     # Type-check with tsc -b and build dist/
npm run preview   # Preview production bundle locally
```

## Structure & Resume Sync

- `src/data/personal.ts` — Profile bio, metrics, education, certifications, and contact channels.
- `src/data/projects.ts` — Featured AI systems, architecture node flows, and impact metrics.
- `src/data/experience.ts` — Career roles, deliverables, and shipped systems.
- `src/data/technologies.ts` — Core technical stack grouped by engineering domain.
- `public/Athavan_V_Resume.pdf` — Downloadable PDF resume linked directly from `ResumeModal`.
