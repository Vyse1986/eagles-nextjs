# Eagles Nest: Philadelphia Eagles Fan Site

A ground-up rebuild of my 2021 bootcamp-prerequisite project
([Vyse1986/eagles2](https://github.com/Vyse1986/eagles2)), which was 13 hand-written HTML pages and CSS.
This version rebuilds it with a modern stack and modern practices, keeps the original news, photos, videos,
podcasts and contact form, and replaces the 2021 roster and schedule with current-season data synced from ESPN.
The design takes its cues from NFL team sites.

> Unofficial fan project. Not affiliated with the Philadelphia Eagles or the NFL.

## Tech stack

| Area      | Choice                                                               |
| --------- | -------------------------------------------------------------------- |
| Framework | [Next.js](https://nextjs.org) (App Router) + React Server Components |
| Language  | TypeScript (strict)                                                  |
| Styling   | Tailwind CSS v4 with a custom Eagles theme                           |
| Testing   | Vitest + React Testing Library                                       |
| Quality   | ESLint, Prettier, TypeScript type-checking                           |
| CI/CD     | GitHub Actions → static export → GitHub Pages                        |

## What changed from the original

| 2021 version                                    | 2026 rebuild                                                                               |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Header, nav and sidebar copy-pasted on 13 pages | One shared layout with `SiteHeader` / `SiteFooter` components                              |
| Roster, schedule and news hard-coded in HTML    | Typed data modules in `src/data/`; roster and schedule synced from ESPN by a script        |
| One HTML file per player bio                    | A single dynamic route, `/players/[slug]`, pre-rendered for each featured player           |
| Float-based layout, fixed widths                | Responsive grid/flex layout with a mobile menu                                             |
| Static tables                                   | Roster with filter/search/sort; schedule with results, next game and computed season stats |
| Form posted to a placeholder page               | Client-side validation with accessible error messages and a success state                  |
| Full-size images                                | Resized assets served through `next/image` with lazy loading and blur placeholders         |
| YouTube iframes loaded on page load             | Click-to-play embeds on the privacy-enhanced `youtube-nocookie.com` domain                 |
| No tests or tooling                             | Unit and component tests, lint, type-check and formatting run in CI on every push          |

Accessibility: semantic landmarks, a skip link, `aria-current` navigation, labelled form controls, keyboard-navigable
photo lightbox (`<dialog>`), and `prefers-reduced-motion` support.

## Project structure

```
src/
  app/                 Routes (App Router)
    page.tsx           Home: schedule ribbon, lead story, news, spotlights
    roster/            Interactive roster
    players/[slug]/    Player profiles (statically generated)
    schedule/          Results, kickoff times and TV
    news/ news/[slug]/ News list and articles
    photos/ videos/ podcasts/ contact/
  components/          Reusable UI (client components marked "use client")
  data/                Typed content: players, schedule, teams, news, media
    generated/         JSON written by `npm run sync:data` (do not edit by hand)
  lib/                 Pure helpers (formatting, records, dates) and shared types
scripts/
  sync-espn.ts         Pulls schedule, results, depth chart and stats from ESPN
  assets/              Optimized images
```

## Getting started

Requires Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | Purpose                               |
| ------------------- | ------------------------------------- |
| `npm run build`     | Static export to `out/`               |
| `npm start`         | Serve the built `out/` folder locally |
| `npm test`          | Run the test suite                    |
| `npm run lint`      | ESLint                                |
| `npm run typecheck` | Generate route types and run `tsc`    |
| `npm run format`    | Format with Prettier                  |
| `npm run check`     | Everything CI runs, except the build  |
| `npm run sync:data` | Refresh roster and schedule from ESPN |

## Updating the roster and schedule

The site never calls ESPN while it runs. Instead, `npm run sync:data` downloads the latest schedule, results,
depth chart, injured reserve list, featured-player stats and headshots (compressed to WebP) from ESPN's public API, and writes them to
`src/data/generated/*.json`. Commit those files to publish the update:

```bash
npm run sync:data
npm test           # data-integrity tests catch a bad sync
git add src/data/generated && git commit -m "Sync roster and schedule"
```

Builds stay fast and reproducible, and the site keeps working if the API changes. If ESPN changes its format,
the script fails loudly instead of writing bad data. Featured-player bios are hand-written in
`src/data/players.ts`; the featured list and their stat columns are configured at the top of the sync script.

## Deployment

`.github/workflows/ci.yml` runs lint, type-check, tests and the build on every push and pull request. On `main`,
it publishes the static export to GitHub Pages.

One-time setup: in the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
The workflow sets `NEXT_PUBLIC_BASE_PATH` (for example `/eagles-nextjs`) so links and assets work under the
project-site sub-path.

## Credits

News, photos and media come from the original 2021 project. Roster, schedule, stats and player headshots come from
ESPN's public API. Team names and logos are trademarks of their respective owners and appear here for non-commercial, educational
purposes.
