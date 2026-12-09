import { describe, expect, it } from "vitest";
import { articles } from "../news";
import { players } from "../players";
import { BYE_WEEK, preseason, regularSeason } from "../schedule";
import { teams } from "../teams";

describe("data integrity", () => {
  it("has unique player slugs and jersey numbers", () => {
    expect(new Set(players.map((p) => p.slug)).size).toBe(players.length);
    expect(new Set(players.map((p) => p.number)).size).toBe(players.length);
  });

  it("lists 11 starters on each side of the ball", () => {
    expect(players.filter((p) => p.side === "offense")).toHaveLength(11);
    expect(players.filter((p) => p.side === "defense")).toHaveLength(11);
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

  it("keeps news sorted newest first with unique slugs", () => {
    const dates = articles.map((a) => a.date);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
  });
});
