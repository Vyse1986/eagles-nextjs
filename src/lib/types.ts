import type { StaticImageData } from "next/image";

export type Side = "offense" | "defense";

export interface Player {
  slug: string;
  name: string;
  number: number;
  position: string;
  side: Side;
  /** Players with a full profile page. */
  featured?: {
    image: StaticImageData;
    college: string;
    drafted: string;
    bio: string[];
  };
}

export interface Team {
  code: string;
  city: string;
  name: string;
  logo: StaticImageData;
}

export interface Game {
  week: number | null; // null for preseason
  date: string; // ISO date, kickoff local to Eastern Time
  time: string; // e.g. "1:00 PM" or "TBD"
  opponent: string; // team code
  home: boolean;
  /** Point spread from the Eagles' perspective; null when no line was offered. */
  line: number | null;
  odds: number | null;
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
