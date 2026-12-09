import type { Game } from "@/lib/types";
import scheduleJson from "./generated/schedule.json";

/** Synced from ESPN by `npm run sync:data`. */
export const SEASON: number = scheduleJson.season;
export const BYE_WEEK: number = scheduleJson.byeWeek;
export const HEAD_COACH: string | null = scheduleJson.coach;
export const SYNCED_AT: string = scheduleJson.fetchedAt;

export const preseason: Game[] = scheduleJson.preseason;
export const regularSeason: Game[] = scheduleJson.regularSeason;
