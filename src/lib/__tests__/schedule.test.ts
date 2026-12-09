import { describe, expect, it } from "vitest";
import { regularSeason } from "@/data/schedule";
import type { Game } from "@/lib/types";
import { formatGameDate, formatLine, formatOdds, isFavored, payout, projectedRecord } from "../schedule";

const game = (line: number | null): Game => ({
  week: 1,
  date: "2021-09-12",
  time: "1:00 PM",
  opponent: "ATL",
  home: false,
  line,
  odds: -110,
});

describe("formatting", () => {
  it("formats dates without timezone drift", () => {
    expect(formatGameDate("2021-09-12")).toBe("Sun, Sep 12");
    expect(formatGameDate("2022-01-09")).toBe("Sun, Jan 9");
  });

  it("formats spreads with an explicit sign", () => {
    expect(formatLine(3.5)).toBe("+3.5");
    expect(formatLine(-1)).toBe("-1");
    expect(formatLine(0)).toBe("PK");
    expect(formatLine(null)).toBe("N/A");
  });

  it("formats American odds", () => {
    expect(formatOdds(-110)).toBe("-110");
    expect(formatOdds(150)).toBe("+150");
    expect(formatOdds(null)).toBe("N/A");
  });
});

describe("betting math", () => {
  it("treats a negative line as favored", () => {
    expect(isFavored(game(-1.5))).toBe(true);
    expect(isFavored(game(3))).toBe(false);
    expect(isFavored(game(null))).toBe(false);
  });

  it("calculates payouts for favorites and underdogs", () => {
    expect(payout(-110, 110)).toBe(100);
    expect(payout(110, 100)).toBe(110);
    expect(payout(-110, 100)).toBe(90.91);
  });

  it("projects a record, skipping games without a line or a pick'em", () => {
    expect(projectedRecord([game(-3), game(4), game(null), game(0)])).toEqual({ wins: 1, losses: 1 });
  });

  it("matches the 3-14 projection from the original project", () => {
    expect(projectedRecord(regularSeason)).toEqual({ wins: 3, losses: 14 });
  });
});
