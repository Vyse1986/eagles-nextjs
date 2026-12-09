import type { Team } from "@/lib/types";
import teamsJson from "./generated/teams.json";

export const teams: Record<string, Team> = teamsJson;

export function getTeam(code: string): Team {
  const team = teams[code];
  if (!team) throw new Error(`Unknown team code: ${code}`);
  return team;
}
