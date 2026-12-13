# Portfolio — Tetiana Tukash

UX/UI portfolio site, built with [Astro](https://astro.build) (static output) and deployed on Vercel.
The plan the site follows lives in [`docs/portfolio-plan.html`](docs/portfolio-plan.html).

## Commands

| Command           | Action                              |
| ----------------- | ----------------------------------- |
| `npm install`     | Install dependencies                |
| `npm run dev`     | Dev server at `localhost:4321`      |
| `npm run build`   | Production build into `dist/`       |
| `npm run preview` | Preview the production build        |

## Status

- Implemented: first screen (nav, hero, three case cards) from the Figma concept, desktop and mobile, in English (`/`) and Ukrainian (`/uk/`). All copy lives in `src/i18n/index.ts`.
- Placeholders: links to `/about`, `/contact`, `/cv.pdf` and `/work/*` point to pages that do not exist yet.

## Deploy

Import the repository in Vercel — the Astro preset is detected automatically (build `npm run build`, output `dist`).
