import type { StaticImageData } from "next/image";

export type Side = "offense" | "defense";

export interface Player {
  slug: string;
  name: string;
  number: number;
  position: string;
  side: Side;
}

export interface StatLine {
  label: string;
  value: string;
}

/** A player with a profile page: synced facts from ESPN plus a hand-written bio. */
export interface FeaturedPlayer extends Player {
  college: string | null;
  draft: string | null;
  experience: string | null;
  height: string;
  weight: string;
  bio: string[];
  seasonStats: StatLine[];
  /** Transparent-background headshot, when one was synced. */
  headshot?: StaticImageData;
}

export interface InjuredPlayer {
  name: string;
  number: number;
  position: string;
}

export interface Team {
  code: string;
  location: string;
  name: string;
  /** Primary team color, used for the opponent badge. */
  color: string;
}

export interface Game {
  week: number | null; // null for preseason
  /** Kickoff as an ISO timestamp in UTC. */
  kickoff: string;
  /** True when the league has not set the kickoff time yet. */
  timeTbd: boolean;
  opponent: string; // team code
  home: boolean;
  neutralSite: boolean;
  venue: string | null;
  tv: string[];
  result: { eagles: number; opponent: number } | null;
}

export interface Article {
  slug: string;
  title: string;
  date: string;
  category: string;
  image: StaticImageData;
  imageAlt: string;
  body: string[];
}

export interface Photo {
  src: StaticImageData;
  alt: string;
  caption: string;
}

export interface Video {
  youtubeId: string;
  title: string;
}

export interface Podcast {
  show: string;
  episodes: { title: string; embedUrl: string }[];
}
