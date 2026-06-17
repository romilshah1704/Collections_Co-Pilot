# Collections Co-Pilot - Standalone Web Demo

Interactive 5-scene demo of the Collections Co-Pilot solution, ported from the Cursor Canvas (`DailyPortfolioInsightDemo.tsx` with a lightweight `web/src/ui/` shim).

## Prerequisites

- Node.js 18+ and npm (or the repo''s portable toolchain under `.tools/node/` — not committed)

## Setup

```bash
cd web
npm install
```

## Development

```bash
cd web
npm run dev
```

Open the URL Vite prints (with base path `/Collections_Co-Pilot/`), typically:

**http://localhost:5173/Collections_Co-Pilot/**

## Production build

```bash
cd web
npm run build
```

Output is written to `web/dist/`. Preview the production bundle locally:

```bash
cd web
npm run preview
```

Then open the preview URL shown in the terminal (same base path as dev).

## GitHub Pages

Pushes to the `github-pages` branch trigger [.github/workflows/deploy-pages.yml](../.github/workflows/deploy-pages.yml).

**Live site:** https://romilshah1704.github.io/Collections_Co-Pilot/

Vite `base` is `/Collections_Co-Pilot/` in `vite.config.ts` for project-page hosting.
