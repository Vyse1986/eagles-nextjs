/**
 * Pulls the Eagles' current schedule, results, depth chart and featured-player stats
 * from ESPN's public site API and writes them to src/data/generated/*.json.
 *
 * Usage:  npm run sync:data
 *
 * The site never calls ESPN at runtime: the JSON files are committed, so builds are
 * reproducible and the static export works offline. Re-run this script to refresh.
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const API = "https://site.api.espn.com/apis";
const TEAM = "phi";
const OUT_DIR = new URL("../src/data/generated/", import.meta.url);
const HEADSHOT_DIR = new URL("../src/assets/headshots/", import.meta.url);

/**
 * Featured players and the stats to show for each. Each stat names the index in ESPN's
 * stat table plus the label ESPN uses there, so a change in ESPN's layout fails loudly
 * instead of silently showing the wrong number.
 */
const FEATURED: Record<string, Array<[index: number, espnLabel: string, display: string]>> = {
  "saquon-barkley": [
    [1, "YDS", "Rush yards"],
    [3, "TD", "Rush TD"],
    [2, "AVG", "Yards / carry"],
    [6, "YDS", "Rec yards"],
  ],
  "devonta-smith": [
    [0, "REC", "Receptions"],
    [2, "YDS", "Rec yards"],
    [4, "TD", "Touchdowns"],
    [3, "AVG", "Yards / catch"],
  ],
  "jalen-carter": [
    [0, "TOT", "Tackles"],
    [3, "SACK", "Sacks"],
    [4, "FF", "Forced fumbles"],
    [12, "PD", "Passes defended"],
  ],
  "quinyon-mitchell": [
    [0, "TOT", "Tackles"],
    [12, "PD", "Passes defended"],
    [7, "INT", "Interceptions"],
    [1, "SOLO", "Solo tackles"],
  ],
};

/** Depth-chart formations and slots to treat as the starting lineup, in display order. */
const LINEUPS = {
  offense: { formation: "3WR 1TE", slots: ["qb", "rb", "wr1", "wr2", "wr3", "te", "lt", "lg", "c", "rg", "rt"] },
  defense: {
    formation: "Base 3-4 D",
    slots: ["lde", "nt", "rde", "wlb", "lilb", "rilb", "slb", "lcb", "rcb", "ss", "fs"],
  },
} as const;

// ---------------------------------------------------------------------------

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- ESPN responses are large and loosely typed; the script validates the fields it reads.
type Json = any;

async function get(path: string): Promise<Json> {
  const res = await fetch(`${API}${path}`);
  if (!res.ok) throw new Error(`ESPN ${res.status} for ${path}`);
  return res.json();
}

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[.'’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function toGame(event: Json, preseason: boolean) {
  const comp = event.competitions[0];
  const us = comp.competitors.find((c: Json) => c.team.abbreviation === "PHI");
  const them = comp.competitors.find((c: Json) => c.team.abbreviation !== "PHI");
  const completed = Boolean(comp.status?.type?.completed);
  const score = (c: Json) => Number(c.score?.displayValue ?? c.score);
  return {
    week: preseason ? null : event.week.number,
    kickoff: event.date,
    // ESPN parks unscheduled kickoffs (e.g. Week 18 before flex) at 05:00Z.
    timeTbd: Boolean(comp.timeValid === false || event.date.endsWith("T05:00Z")),
    opponent: them.team.abbreviation,
    home: us.homeAway === "home" && !comp.neutralSite,
    neutralSite: Boolean(comp.neutralSite),
    venue: comp.venue?.fullName ?? null,
    tv: (comp.broadcasts ?? []).map((b: Json) => b.media?.shortName).filter(Boolean),
    result: completed ? { eagles: score(us), opponent: score(them) } : null,
  };
}

async function main() {
  const fetchedAt = new Date().toISOString();

  const [teamsRes, regular, pre, rosterRes, depthRes] = await Promise.all([
    get("/site/v2/sports/football/nfl/teams"),
    get(`/site/v2/sports/football/nfl/teams/${TEAM}/schedule?seasontype=2`),
    get(`/site/v2/sports/football/nfl/teams/${TEAM}/schedule?seasontype=1`),
    get(`/site/v2/sports/football/nfl/teams/${TEAM}/roster`),
    get(`/site/v2/sports/football/nfl/teams/${TEAM}/depthcharts`),
  ]);

  // Teams -------------------------------------------------------------------
  const teams = Object.fromEntries(
    teamsRes.sports[0].leagues[0].teams.map(({ team }: Json) => [
      team.abbreviation,
      { code: team.abbreviation, location: team.location, name: team.name, color: `#${team.color}` },
    ]),
  );

  // Schedule ----------------------------------------------------------------
  const schedule = {
    season: regular.season.year as number,
    fetchedAt,
    byeWeek: regular.byeWeek as number,
    coach: rosterRes.coach?.map((c: Json) => `${c.firstName} ${c.lastName}`)[0] ?? null,
    preseason: pre.events.map((e: Json) => toGame(e, true)),
    regularSeason: regular.events.map((e: Json) => toGame(e, false)),
  };

  // Roster ------------------------------------------------------------------
  const athletes = new Map<string, Json>();
  for (const group of rosterRes.athletes)
    for (const a of group.items) athletes.set(a.id, { ...a, group: group.position });

  const formation = (name: string) => {
    const f = depthRes.depthchart.find((d: Json) => d.name === name);
    if (!f) throw new Error(`Depth chart formation "${name}" not found`);
    return f.positions;
  };

  const toPlayer = (a: Json, position: string, side: "offense" | "defense") => ({
    espnId: a.id as string,
    slug: slugify(a.fullName),
    name: a.fullName as string,
    number: Number(a.jersey),
    position,
    side,
  });

  const starters = (["offense", "defense"] as const).flatMap((side) => {
    const { formation: name, slots } = LINEUPS[side];
    const positions = formation(name);
    return slots.map((slot) => {
      const entry = positions[slot];
      if (!entry) throw new Error(`Slot "${slot}" missing from ${name}`);
      const a = athletes.get(entry.athletes[0].id);
      if (!a) throw new Error(`Starter ${entry.athletes[0].displayName} not on roster`);
      return toPlayer(a, entry.position.abbreviation, side);
    });
  });

  const injuredReserve = [...athletes.values()]
    .filter((a) => a.group === "injuredReserveOrOut" && a.injuries?.some((i: Json) => i.status === "Injured Reserve"))
    .map((a) => ({ name: a.fullName as string, number: Number(a.jersey), position: a.position.abbreviation as string }))
    .sort((x, y) => x.number - y.number);

  // Featured-player stats ---------------------------------------------------
  const bySlug = new Map([...athletes.values()].map((a) => [slugify(a.fullName), a]));
  const featured: Record<string, Json> = {};
  for (const [slug, picks] of Object.entries(FEATURED)) {
    const a = bySlug.get(slug);
    if (!a) throw new Error(`Featured player ${slug} is no longer on the roster`);
    const [profile, overview] = await Promise.all([
      get(`/common/v3/sports/football/nfl/athletes/${a.id}`),
      get(`/common/v3/sports/football/nfl/athletes/${a.id}/overview`),
    ]);
    const labels: string[] = overview.statistics.labels;
    const season = overview.statistics.splits.find((s: Json) => s.displayName === "Regular Season");
    featured[slug] = {
      espnId: a.id,
      number: Number(a.jersey),
      position: a.position.abbreviation,
      height: a.displayHeight,
      weight: a.displayWeight,
      age: a.age,
      college: a.college?.name ?? null,
      experience: profile.athlete?.displayExperience ?? null,
      draft: profile.athlete?.displayDraft ?? null,
      seasonStats: picks.map(([i, expected, label]) => {
        if (labels[i] !== expected) throw new Error(`${slug}: expected ${expected} at ${i}, got ${labels[i]}`);
        return { label, value: season?.stats[i] ?? "0" };
      }),
    };
  }

  const roster = { season: schedule.season, fetchedAt, starters, injuredReserve, featured };

  await mkdir(OUT_DIR, { recursive: true });
  const write = (file: string, data: unknown) =>
    writeFile(new URL(file, OUT_DIR), `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await Promise.all([write("teams.json", teams), write("schedule.json", schedule), write("roster.json", roster)]);

  // Headshots ---------------------------------------------------------------
  // Downloaded into the repo (not hot-linked) so the site serves its own optimized copies,
  // then indexed in a generated module of static imports that next/image can size and blur.
  await mkdir(HEADSHOT_DIR, { recursive: true });
  const headshotSlugs: string[] = [];
  for (const slug of Object.keys(FEATURED)) {
    const url = bySlug.get(slug)?.headshot?.href;
    if (!url) {
      console.warn(`No headshot for ${slug}; the card will fall back to the jersey number.`);
      continue;
    }
    const res = await fetch(url);
    if (!res.ok || !res.headers.get("content-type")?.startsWith("image/png")) {
      throw new Error(`Headshot download failed for ${slug}: ${res.status}`);
    }
    // ESPN serves 600px transparent PNGs (~250 KB); a 480px WebP keeps transparency at a fraction of the size.
    await sharp(Buffer.from(await res.arrayBuffer()))
      .resize({ width: 480 })
      .webp({ quality: 82, alphaQuality: 90 })
      .toFile(new URL(`${slug}.webp`, HEADSHOT_DIR).pathname);
    headshotSlugs.push(slug);
  }
  // Remove headshots for players who are no longer featured.
  for (const file of await readdir(HEADSHOT_DIR)) {
    if (!headshotSlugs.includes(file.replace(/\.webp$/, ""))) await rm(new URL(file, HEADSHOT_DIR));
  }
  const ident = (slug: string) => slug.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
  await writeFile(
    new URL("headshots.ts", OUT_DIR),
    [
      "// Generated by scripts/sync-espn.ts. Do not edit by hand.",
      'import type { StaticImageData } from "next/image";',
      ...headshotSlugs.map((slug) => `import ${ident(slug)} from "@/assets/headshots/${slug}.webp";`),
      "",
      "export const headshots: Record<string, StaticImageData> = {",
      ...headshotSlugs.map((slug) => `  "${slug}": ${ident(slug)},`),
      "};",
      "",
    ].join("\n"),
    "utf8",
  );

  const record = schedule.regularSeason.reduce(
    (r: { w: number; l: number; t: number }, g: Json) => {
      if (!g.result) return r;
      if (g.result.eagles > g.result.opponent) r.w++;
      else if (g.result.eagles < g.result.opponent) r.l++;
      else r.t++;
      return r;
    },
    { w: 0, l: 0, t: 0 },
  );
  console.log(
    `Synced ${schedule.season}: ${schedule.regularSeason.length} games (record ${record.w}-${record.l}${record.t ? `-${record.t}` : ""}), ` +
      `${starters.length} starters, ${injuredReserve.length} on IR, ${Object.keys(featured).length} featured players (${headshotSlugs.length} headshots).`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
