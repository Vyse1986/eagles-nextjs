import type { Game } from "./types";

const TZ = "America/New_York";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: TZ,
});
const timeFormatter = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: TZ });

/** Kickoff date in Eastern Time, e.g. "Sun, Sep 13". */
export function formatGameDate(game: Pick<Game, "kickoff">): string {
  return dateFormatter.format(new Date(game.kickoff));
}

/** Kickoff time in Eastern Time, e.g. "1:00 PM", or "TBD". */
export function formatKickoff(game: Pick<Game, "kickoff" | "timeTbd">): string {
  return game.timeTbd ? "TBD" : timeFormatter.format(new Date(game.kickoff));
}

export type Outcome = "W" | "L" | "T";

export function outcome(game: Game): Outcome | null {
  if (!game.result) return null;
  const { eagles, opponent } = game.result;
  return eagles > opponent ? "W" : eagles < opponent ? "L" : "T";
}

/** e.g. "W 24-22" (Eagles score first), or null for games not yet played. */
export function formatResult(game: Game): string | null {
  const o = outcome(game);
  return o && game.result ? `${o} ${game.result.eagles}-${game.result.opponent}` : null;
}

export function record(games: Game[]): { wins: number; losses: number; ties: number } {
  const r = { wins: 0, losses: 0, ties: 0 };
  for (const g of games) {
    const o = outcome(g);
    if (o === "W") r.wins++;
    else if (o === "L") r.losses++;
    else if (o === "T") r.ties++;
  }
  return r;
}

export function formatRecord(r: { wins: number; losses: number; ties: number }): string {
  return `${r.wins}-${r.losses}${r.ties ? `-${r.ties}` : ""}`;
}

/** The first game without a result, if any. */
export function nextGame(games: Game[]): Game | undefined {
  return games.find((g) => !g.result);
}

/** "vs", "@", or "vs" with a neutral-site marker. */
export function matchupPrefix(game: Pick<Game, "home" | "neutralSite">): string {
  if (game.neutralSite) return "vs";
  return game.home ? "vs" : "@";
}
