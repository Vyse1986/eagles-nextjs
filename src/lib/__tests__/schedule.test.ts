import { describe, expect, it } from "vitest";
import type { Game } from "@/lib/types";
import {
  formatGameDate,
  formatKickoff,
  formatRecord,
  formatResult,
  matchupPrefix,
  nextGame,
  outcome,
  record,
} from "../schedule";

const game = (overrides: Partial<Game> = {}): Game => ({
  week: 1,
  kickoff: "2026-09-13T20:25Z",
  timeTbd: false,
  opponent: "WSH",
  home: true,
  neutralSite: false,
  venue: "Lincoln Financial Field",
  tv: ["Fox"],
  result: null,
  ...overrides,
});

describe("dates and times", () => {
  it("formats kickoff in Eastern Time, not UTC", () => {
    expect(formatGameDate(game())).toBe("Sun, Sep 13");
    expect(formatKickoff(game())).toBe("4:25 PM");
  });

  it("rolls a late UTC kickoff back to the correct Eastern date", () => {
    // Monday Night Football: 00:15 UTC Tuesday is 8:15 PM ET Monday.
    const mnf = game({ kickoff: "2026-09-29T00:15Z" });
    expect(formatGameDate(mnf)).toBe("Mon, Sep 28");
    expect(formatKickoff(mnf)).toBe("8:15 PM");
  });

  it("shows TBD for unscheduled kickoffs", () => {
    expect(formatKickoff(game({ timeTbd: true }))).toBe("TBD");
  });
});

describe("results", () => {
  it("labels wins, losses and ties with the Eagles' score first", () => {
    expect(formatResult(game({ result: { eagles: 24, opponent: 22 } }))).toBe("W 24-22");
    expect(formatResult(game({ result: { eagles: 7, opponent: 27 } }))).toBe("L 7-27");
    expect(outcome(game({ result: { eagles: 20, opponent: 20 } }))).toBe("T");
    expect(formatResult(game())).toBeNull();
  });

  it("computes a record and only shows ties when there are any", () => {
    const games = [
      game({ result: { eagles: 24, opponent: 22 } }),
      game({ result: { eagles: 7, opponent: 27 } }),
      game({ result: { eagles: 10, opponent: 27 } }),
      game(),
    ];
    expect(record(games)).toEqual({ wins: 1, losses: 2, ties: 0 });
    expect(formatRecord(record(games))).toBe("1-2");
    expect(formatRecord({ wins: 1, losses: 2, ties: 1 })).toBe("1-2-1");
  });

  it("finds the next unplayed game", () => {
    const upcoming = game({ week: 2 });
    expect(nextGame([game({ result: { eagles: 1, opponent: 0 } }), upcoming])).toBe(upcoming);
    expect(nextGame([game({ result: { eagles: 1, opponent: 0 } })])).toBeUndefined();
  });

  it("uses vs for home and neutral-site games and @ for road games", () => {
    expect(matchupPrefix({ home: true, neutralSite: false })).toBe("vs");
    expect(matchupPrefix({ home: false, neutralSite: false })).toBe("@");
    expect(matchupPrefix({ home: false, neutralSite: true })).toBe("vs");
  });
});
