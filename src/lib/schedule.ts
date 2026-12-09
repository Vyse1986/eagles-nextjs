import type { Game } from "./types";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC", // dates are stored as calendar days, so render them without shifting
});

export function formatGameDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatLine(line: number | null): string {
  if (line === null) return "N/A";
  if (line === 0) return "PK";
  return line > 0 ? `+${line}` : `${line}`;
}

export function formatOdds(odds: number | null): string {
  if (odds === null) return "N/A";
  return odds > 0 ? `+${odds}` : `${odds}`;
}

/** The Eagles are favored when the spread is negative. */
export function isFavored(game: Game): boolean {
  return game.line !== null && game.line < 0;
}

/** Projected wins/losses if every favorite won. Games without a line are skipped. */
export function projectedRecord(games: Game[]): { wins: number; losses: number } {
  const lined = games.filter((g) => g.line !== null && g.line !== 0);
  const wins = lined.filter(isFavored).length;
  return { wins, losses: lined.length - wins };
}

/** Convert American odds to the payout on a winning bet of `stake`. */
export function payout(odds: number, stake: number): number {
  const profit = odds > 0 ? (stake * odds) / 100 : (stake * 100) / Math.abs(odds);
  return Math.round(profit * 100) / 100;
}
