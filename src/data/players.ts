import type { FeaturedPlayer, InjuredPlayer, Player, Side } from "@/lib/types";
import { headshots } from "./generated/headshots";
import rosterJson from "./generated/roster.json";

/** Current starters from the ESPN depth chart (synced by `npm run sync:data`). */
export const players: Player[] = rosterJson.starters.map((p) => ({ ...p, side: p.side as Side }));

export const injuredReserve: InjuredPlayer[] = rosterJson.injuredReserve;

export const ROSTER_SYNCED_AT: string = rosterJson.fetchedAt;

/**
 * Hand-written bios for the featured players. Everything else on their profile
 * (number, college, draft, season stats) comes from the synced data.
 */
const bios: Record<keyof typeof rosterJson.featured, { name: string; side: Side; bio: string[] }> = {
  "saquon-barkley": {
    name: "Saquon Barkley",
    side: "offense",
    bio: [
      "The New York Giants drafted Saquon Barkley second overall out of Penn State in 2018, and he spent six seasons there before signing with the Eagles in 2024.",
      "His first year in Philadelphia was one for the record books: Barkley ran for 2,005 yards, joining the NFL's exclusive 2,000-yard club, was named AP Offensive Player of the Year, and helped the Eagles win Super Bowl LIX.",
    ],
  },
  "devonta-smith": {
    name: "DeVonta Smith",
    side: "offense",
    bio: [
      "DeVonta Smith won the 2020 Heisman Trophy at Alabama, where he caught passes from Jalen Hurts, and the Eagles traded up to draft him 10th overall in 2021.",
      'Nicknamed "Slim Reaper," Smith is known for precise route running and sure hands, and he was a key piece of the receiving corps on the Super Bowl LIX championship team.',
    ],
  },
  "jalen-carter": {
    name: "Jalen Carter",
    side: "defense",
    bio: [
      "A two-time national champion at Georgia, Jalen Carter was selected ninth overall by the Eagles in the 2023 NFL Draft.",
      "Carter's rare burst for an interior lineman makes him a constant presence in opposing backfields, and he anchors the Eagles' defensive front.",
    ],
  },
  "quinyon-mitchell": {
    name: "Quinyon Mitchell",
    side: "defense",
    bio: [
      "The Eagles drafted cornerback Quinyon Mitchell 22nd overall out of Toledo in 2024.",
      "Mitchell stepped straight into the starting lineup as a rookie and started for the defense that won Super Bowl LIX. His speed and physical coverage have made him one of the league's top young corners.",
    ],
  },
};

export const featuredPlayers: FeaturedPlayer[] = Object.entries(rosterJson.featured).map(([slug, synced]) => {
  const written = bios[slug as keyof typeof bios];
  return {
    slug,
    name: written.name,
    side: written.side,
    bio: written.bio,
    number: synced.number,
    position: synced.position,
    college: synced.college,
    draft: synced.draft,
    experience: synced.experience,
    height: synced.height,
    weight: synced.weight,
    seasonStats: synced.seasonStats,
    headshot: headshots[slug],
  };
});

export function getFeaturedPlayer(slug: string): FeaturedPlayer | undefined {
  return featuredPlayers.find((p) => p.slug === slug);
}

export function isFeatured(slug: string): boolean {
  return featuredPlayers.some((p) => p.slug === slug);
}
