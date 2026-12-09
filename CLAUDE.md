# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev                 # dev server at http://localhost:3000
npm run build               # static export to out/
npm run check               # lint + typecheck + tests + prettier check (everything CI runs except the build)
npm test                    # vitest, all tests
npx vitest run src/lib/__tests__/schedule.test.ts   # one file
npx vitest run -t "rolls a late UTC kickoff"         # one test by name
npm run typecheck           # runs `next typegen` first; PageProps<"/route"> types come from it
npm run format              # prettier (with tailwind class sorting)
npm run sync:data           # refresh roster/schedule/stats/headshots from ESPN (see below)
```

In Claude Code cloud sessions, Node's `fetch` only goes through the proxy with `NODE_USE_ENV_PROXY=1 npm run sync:data`, and
`site.api.espn.com` / `a.espncdn.com` must be allowed hosts.

## Architecture

**Static export to GitHub Pages.** `next.config.ts` sets `output: "export"`, `trailingSlash: true`,
`images.unoptimized: true`, and `basePath` from `NEXT_PUBLIC_BASE_PATH` (CI sets it to `/eagles-nextjs`). Consequences:

- No server features: no server actions, route handlers that read the request, cookies, rewrites or ISR.
  `cacheComponents` / `partialPrefetching` must stay off (unsupported with static export).
- Dynamic routes (`news/[slug]`, `players/[slug]`) need `generateStaticParams` and `dynamicParams = false`.
- Internal hrefs end with `/` (e.g. `/players/${slug}/`). Use `next/link` and statically imported images so `basePath` is
  applied automatically; a hard-coded string path like `/foo.png` breaks under the Pages sub-path.

**Data flow: ESPN → committed JSON → typed modules → pages.** The site never calls an API at runtime.

1. `scripts/sync-espn.ts` (run directly by Node with type stripping; erasable TS syntax only) fetches ESPN's public API
   and writes `src/data/generated/{teams,schedule,roster}.json`, downloads featured-player headshots to
   `src/assets/headshots/*.webp` (compressed with sharp), and generates `src/data/generated/headshots.ts` (static imports).
   Everything under `generated/` and `assets/headshots/` is machine-written. Re-run the script; don't hand-edit.
2. `src/data/{schedule,players,teams}.ts` wrap the JSON with types from `src/lib/types.ts`. `players.ts` merges synced
   facts with **hand-written bios** for featured players. Adding a featured player means updating both the `FEATURED`
   stat config in the sync script (index + expected ESPN label, which fails loudly if ESPN's layout shifts) and the
   `bios` map in `players.ts`.
3. `src/data/{news,media}.ts` are hand-maintained content from the original 2021 project (static image imports).

`src/data/__tests__/data.test.ts` checks the synced data (11 starters per side, 17 games, chronological order, known
opponents). Run `npm test` after every sync. Component tests use fixed fixtures, not the synced data, so they don't break on a re-sync.

**Dates/times.** Games store `kickoff` as a UTC ISO string. All display goes through `src/lib/schedule.ts`, which
formats in `America/New_York` (prime-time games fall on the next UTC day). `timeTbd` marks unscheduled kickoffs (ESPN
uses a `05:00Z` placeholder). Records, results and "next game" are derived from `result`, never stored.

**Components.** Pages and most components are server components. Only interactive pieces are client components
(`"use client"`): `SiteHeader` (mobile menu, active link), `RosterTable` (filter/search/sort), `PhotoGallery` (`<dialog>`
lightbox), `LiteYouTube` (click-to-load embed) and `ContactForm` (client-side validation only; no backend). Pure logic
is exported alongside these (e.g. `filterPlayers`, `validateContact`, `isActive`) so it can be unit-tested.

**Styling.** Tailwind v4 with theme tokens in `src/app/globals.css` (`midnight`, `midnight-dark`, `midnight-deep`,
`kelly`, `silver`, `ink`; `font-display` = Barlow Condensed for headings). Fonts are self-hosted via `@fontsource`.
Opponents are shown as colored `TeamMark` badges (team color from ESPN), not logo images.

## CI/CD

`.github/workflows/ci.yml`: on every push/PR runs lint, typecheck, tests and format check, then builds. On `main` it
deploys `out/` to GitHub Pages. `actions/configure-pages` supplies the base path, so the Pages source must be set to
"GitHub Actions" in repo settings.
