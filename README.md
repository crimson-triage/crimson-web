# crimson-web

The Crimson company website: home page and pilot-list form. Next.js (App Router) and TypeScript, hosted on Cloudflare Workers through OpenNext.

## Run it locally

1. Node 26 (see `.node-version`).
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill it in.
4. `npm run dev`, then open http://localhost:3000

## Checks

| Command | What it does |
| --- | --- |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no output files |
| `npm test` | Unit tests (Vitest) |
| `npm run e2e` | Browser tests (Playwright) |

## Database

SQL for the pilot list lives in `db/`. Run the files in order in the Supabase SQL editor.

## Deploys

Cloudflare Workers Builds deploys `main` automatically. Settings and secrets live in the Cloudflare dashboard, never in this repo.