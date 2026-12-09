import type { Player } from "@/lib/types";
import hurts from "@/assets/players/jalen-hurts.jpg";
import sanders from "@/assets/players/miles-sanders.jpg";
import graham from "@/assets/players/brandon-graham.jpg";
import cox from "@/assets/players/fletcher-cox.jpg";

/** Projected 2021 Week 1 starters, carried over from the original project. */
export const players: Player[] = [
  {
    slug: "jalen-hurts",
    name: "Jalen Hurts",
    number: 1,
    position: "QB",
    side: "offense",
    featured: {
      image: hurts,
      college: "Alabama / Oklahoma",
      drafted: "2020 · Round 2, Pick 53",
      bio: [
        "Jalen Hurts was selected by the Eagles in the second round (53rd overall) of the 2020 NFL Draft after compiling a 38-4 record as a starter during his career at Oklahoma (2019) and Alabama (2016-18). Hurts finished as the runner-up for the Heisman Trophy in 2019, amassing 5,149 yards of total offense and ranking second among NCAA FBS players in both offensive TDs (53) and passer efficiency rating (191.2), trailing only Joe Burrow in each category.",
        "Jalen took over the starting quarterback job from Carson Wentz in the 2020 season. He compiled a 1-3 record as he threw for 1,061 yards, six touchdowns, and four interceptions. He also showed off incredible skill with his legs, producing 354 yards and three touchdowns.",
      ],
    },
  },
  {
    slug: "miles-sanders",
    name: "Miles Sanders",
    number: 26,
    position: "RB",
    side: "offense",
    featured: {
      image: sanders,
      college: "Penn State",
      drafted: "2019 · Round 2, Pick 53",
      bio: [
        "In 2019, Miles Sanders was named to the PFWA All-Rookie Team after leading his class in all-purpose yards (1,641) and scrimmage yards (1,327), and producing the most rushing yards (818) in Eagles rookie history.",
        "Sanders, who totaled 13 plays of 20-plus yards, also ranked third among NFL RBs in scrimmage yards per touch (5.8), trailing only Austin Ekeler (6.9) and Christian McCaffrey (5.9) (min. 200 touches).",
      ],
    },
  },
  { slug: "jordan-mailata", name: "Jordan Mailata", number: 68, position: "LT", side: "offense" },
  { slug: "isaac-seumalo", name: "Isaac Seumalo", number: 73, position: "LG", side: "offense" },
  { slug: "jason-kelce", name: "Jason Kelce", number: 62, position: "C", side: "offense" },
  { slug: "brandon-brooks", name: "Brandon Brooks", number: 79, position: "RG", side: "offense" },
  { slug: "lane-johnson", name: "Lane Johnson", number: 65, position: "RT", side: "offense" },
  { slug: "dallas-goedert", name: "Dallas Goedert", number: 88, position: "TE", side: "offense" },
  { slug: "devonta-smith", name: "DeVonta Smith", number: 6, position: "WR", side: "offense" },
  { slug: "travis-fulgham", name: "Travis Fulgham", number: 13, position: "WR", side: "offense" },
  { slug: "jalen-reagor", name: "Jalen Reagor", number: 18, position: "WR", side: "offense" },
  {
    slug: "brandon-graham",
    name: "Brandon Graham",
    number: 55,
    position: "DE",
    side: "defense",
    featured: {
      image: graham,
      college: "Michigan",
      drafted: "2010 · Round 1, Pick 13",
      bio: [
        "Originally selected by Philadelphia with the 13th overall pick in the 2010 NFL Draft, Brandon Graham is the longest-tenured member of the Eagles.",
        "Graham, who ranks fifth on Philadelphia's all-time sacks list (51.0), recorded one of the top defensive plays in franchise history when he strip-sacked Patriots QB Tom Brady in the fourth quarter of Super Bowl LII.",
      ],
    },
  },
  {
    slug: "fletcher-cox",
    name: "Fletcher Cox",
    number: 91,
    position: "DT",
    side: "defense",
    featured: {
      image: cox,
      college: "Mississippi State",
      drafted: "2012 · Round 1, Pick 12",
      bio: [
        "One of the NFL's best defensive players, Fletcher Cox was originally selected by the Eagles with the 12th overall pick in the 2012 NFL Draft.",
        "A five-time Pro Bowl and four-time All-Pro honoree, Cox has produced 48.0 career sacks (career-high 10.5 sacks in 2018), which are the most by an interior DL in team history (seventh-most overall).",
      ],
    },
  },
  { slug: "javon-hargrave", name: "Javon Hargrave", number: 97, position: "DT", side: "defense" },
  { slug: "derek-barnett", name: "Derek Barnett", number: 96, position: "DE", side: "defense" },
  { slug: "darius-slay", name: "Darius Slay", number: 24, position: "CB", side: "defense" },
  { slug: "steven-nelson", name: "Steven Nelson", number: 17, position: "CB", side: "defense" },
  { slug: "avonte-maddox", name: "Avonte Maddox", number: 29, position: "CB", side: "defense" },
  { slug: "eric-wilson", name: "Eric Wilson", number: 50, position: "LB", side: "defense" },
  { slug: "alex-singleton", name: "Alex Singleton", number: 49, position: "LB", side: "defense" },
  { slug: "anthony-harris", name: "Anthony Harris", number: 41, position: "SS", side: "defense" },
  { slug: "rodney-mcleod", name: "Rodney McLeod", number: 23, position: "FS", side: "defense" },
];

export type FeaturedPlayer = Player & { featured: NonNullable<Player["featured"]> };

export const featuredPlayers = players.filter((p): p is FeaturedPlayer => Boolean(p.featured));

export function getFeaturedPlayer(slug: string): FeaturedPlayer | undefined {
  return featuredPlayers.find((p) => p.slug === slug);
}
