import type { Team } from "@/lib/types";
import atl from "@/assets/teams/atl.png";
import car from "@/assets/teams/car.png";
import dal from "@/assets/teams/dal.png";
import den from "@/assets/teams/den.png";
import det from "@/assets/teams/det.png";
import kc from "@/assets/teams/kc.png";
import lac from "@/assets/teams/lac.png";
import lv from "@/assets/teams/lv.png";
import ne from "@/assets/teams/ne.png";
import no from "@/assets/teams/no.png";
import nyg from "@/assets/teams/nyg.png";
import nyj from "@/assets/teams/nyj.png";
import phi from "@/assets/teams/phi.png";
import pit from "@/assets/teams/pit.png";
import sf from "@/assets/teams/sf.png";
import tb from "@/assets/teams/tb.png";
import was from "@/assets/teams/was.png";

const list: Team[] = [
  { code: "ATL", city: "Atlanta", name: "Falcons", logo: atl },
  { code: "CAR", city: "Carolina", name: "Panthers", logo: car },
  { code: "DAL", city: "Dallas", name: "Cowboys", logo: dal },
  { code: "DEN", city: "Denver", name: "Broncos", logo: den },
  { code: "DET", city: "Detroit", name: "Lions", logo: det },
  { code: "KC", city: "Kansas City", name: "Chiefs", logo: kc },
  { code: "LAC", city: "Los Angeles", name: "Chargers", logo: lac },
  { code: "LV", city: "Las Vegas", name: "Raiders", logo: lv },
  { code: "NE", city: "New England", name: "Patriots", logo: ne },
  { code: "NO", city: "New Orleans", name: "Saints", logo: no },
  { code: "NYG", city: "New York", name: "Giants", logo: nyg },
  { code: "NYJ", city: "New York", name: "Jets", logo: nyj },
  { code: "PHI", city: "Philadelphia", name: "Eagles", logo: phi },
  { code: "PIT", city: "Pittsburgh", name: "Steelers", logo: pit },
  { code: "SF", city: "San Francisco", name: "49ers", logo: sf },
  { code: "TB", city: "Tampa Bay", name: "Buccaneers", logo: tb },
  { code: "WAS", city: "Washington", name: "Football Team", logo: was },
];

export const teams: Record<string, Team> = Object.fromEntries(list.map((t) => [t.code, t]));

export function getTeam(code: string): Team {
  const team = teams[code];
  if (!team) throw new Error(`Unknown team code: ${code}`);
  return team;
}
