import { describe, expect, it } from "vitest";
import { articles } from "../news";
import { featuredPlayers, players } from "../players";
import { BYE_WEEK, preseason, regularSeason } from "../schedule";
import { teams } from "../teams";

/** Guards against a bad `npm run sync:data` run being committed. */
describe("synced data integrity", () => {
  it("has unique player slugs and jersey numbers among starters", () => {
    expect(new Set(players.map((p) => p.slug)).size).toBe(players.length);
    expect(new Set(players.map((p) => p.number)).size).toBe(players.length);
  });

  it("lists 11 starters on each side of the ball", () => {
    expect(players.filter((p) => p.side === "offense")).toHaveLength(11);
    expect(players.filter((p) => p.side === "defense")).toHaveLength(11);
  });

  it("has a bio and season stats for every featured player", () => {
    expect(featuredPlayers.length).toBeGreaterThan(0);
    for (const p of featuredPlayers) {
      expect(p.bio.length).toBeGreaterThan(0);
      expect(p.seasonStats.length).toBeGreaterThan(0);
    }
  });

  it("references only known opponents", () => {
    for (const g of [...preseason, ...regularSeason]) expect(teams[g.opponent]).toBeDefined();
  });

  it("has 17 regular season games across 18 weeks with one bye", () => {
    const weeks = regularSeason.map((g) => g.week);
    expect(regularSeason).toHaveLength(17);
    expect(weeks).not.toContain(BYE_WEEK);
    expect(new Set(weeks).size).toBe(17);
  });

  it("lists games in chronological order with results only for earlier games", () => {
    const times = regularSeason.map((g) => Date.parse(g.kickoff));
    expect(times).toEqual([...times].sort((a, b) => a - b));
    const firstUnplayed = regularSeason.findIndex((g) => !g.result);
    if (firstUnplayed >= 0) expect(regularSeason.slice(firstUnplayed).every((g) => !g.result)).toBe(true);
  });

  it("keeps news sorted newest first with unique slugs", () => {
    const dates = articles.map((a) => a.date);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
  });
});
