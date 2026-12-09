import type { Game } from "@/lib/types";

export const SEASON = 2021;
export const BYE_WEEK = 14;
/** Date the betting lines were captured in the original project. */
export const LINES_AS_OF = "2021-07-28";

export const preseason: Game[] = [
  { week: null, date: "2021-08-12", time: "7:30 PM", opponent: "PIT", home: true, line: null, odds: null },
  { week: null, date: "2021-08-19", time: "7:30 PM", opponent: "NE", home: true, line: null, odds: null },
  { week: null, date: "2021-08-27", time: "7:30 PM", opponent: "NYJ", home: false, line: null, odds: null },
];

export const regularSeason: Game[] = [
  { week: 1, date: "2021-09-12", time: "1:00 PM", opponent: "ATL", home: false, line: 3.5, odds: -115 },
  { week: 2, date: "2021-09-19", time: "1:00 PM", opponent: "SF", home: true, line: 4, odds: -105 },
  { week: 3, date: "2021-09-27", time: "8:15 PM", opponent: "DAL", home: false, line: 6, odds: -110 },
  { week: 4, date: "2021-10-03", time: "1:00 PM", opponent: "KC", home: true, line: 8.5, odds: -110 },
  { week: 5, date: "2021-10-10", time: "1:00 PM", opponent: "CAR", home: false, line: 3, odds: -110 },
  { week: 6, date: "2021-10-14", time: "8:20 PM", opponent: "TB", home: true, line: 7.5, odds: -110 },
  { week: 7, date: "2021-10-24", time: "4:05 PM", opponent: "LV", home: false, line: 3.5, odds: -110 },
  { week: 8, date: "2021-10-31", time: "1:00 PM", opponent: "DET", home: false, line: -1, odds: -110 },
  { week: 9, date: "2021-11-07", time: "4:05 PM", opponent: "LAC", home: true, line: 2, odds: -110 },
  { week: 10, date: "2021-11-14", time: "4:25 PM", opponent: "DEN", home: false, line: 5.5, odds: -110 },
  { week: 11, date: "2021-11-21", time: "1:00 PM", opponent: "NO", home: true, line: 3.5, odds: -110 },
  { week: 12, date: "2021-11-28", time: "1:00 PM", opponent: "NYG", home: false, line: 3, odds: -110 },
  { week: 13, date: "2021-12-05", time: "1:00 PM", opponent: "NYJ", home: false, line: 1.5, odds: -110 },
  { week: 15, date: "2021-12-19", time: "TBD", opponent: "WAS", home: true, line: -1.5, odds: -110 },
  { week: 16, date: "2021-12-26", time: "1:00 PM", opponent: "NYG", home: true, line: -1.5, odds: -110 },
  { week: 17, date: "2022-01-02", time: "1:00 PM", opponent: "WAS", home: false, line: 3.5, odds: -110 },
  { week: 18, date: "2022-01-09", time: "1:00 PM", opponent: "DAL", home: true, line: 4.5, odds: -110 },
];
