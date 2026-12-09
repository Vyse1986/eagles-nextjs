import type { Photo, Podcast, Video } from "@/lib/types";
import helmet from "@/assets/photos/helmet.jpg";
import bama from "@/assets/photos/alabama-reunion.jpg";
import reagor from "@/assets/photos/reagor-catch.jpg";
import wallace from "@/assets/photos/wallace.jpg";
import mailata from "@/assets/photos/mailata.jpg";
import sanders from "@/assets/photos/sanders.jpg";
import ertz from "@/assets/photos/ertz.jpg";
import trenches from "@/assets/photos/trenches.jpg";
import ward from "@/assets/photos/ward.jpg";

export const photos: Photo[] = [
  { src: helmet, alt: "Eagles helmets in the equipment room", caption: "Helmets ready for game day." },
  {
    src: bama,
    alt: "Five former Alabama players pose together on the practice field",
    caption: "Former Alabama players have a small reunion.",
  },
  {
    src: reagor,
    alt: "Jalen Reagor making a one-handed catch",
    caption: "WR Jalen Reagor makes a one-handed touchdown catch.",
  },
  {
    src: trenches,
    alt: "Offensive and defensive lines set at the line of scrimmage",
    caption: "Life in the trenches.",
  },
  {
    src: ward,
    alt: "Receiver fully extended for a catch over a Patriots defender",
    caption: "A full-extension grab in joint practice with the Patriots.",
  },
  {
    src: mailata,
    alt: "Jordan Mailata in pass protection against the Patriots",
    caption: "LT Jordan Mailata holds the edge in joint practice.",
  },
  {
    src: sanders,
    alt: "Miles Sanders running through Patriots defenders",
    caption: "RB Miles Sanders finds a crease.",
  },
  { src: wallace, alt: "Smiling Eagles player in a practice jersey", caption: "All smiles at camp." },
  { src: ertz, alt: "Zach Ertz posing in front of a crowd of fans", caption: "TE Zach Ertz with the fans at camp." },
];

export const videos: Video[] = [
  { youtubeId: "oDS6o_DWIWA", title: "Eagles vs. Steelers - Preseason Week 1" },
  { youtubeId: "alHSNMmAMMg", title: "Head Coach Nick Sirianni Mic'd Up" },
  { youtubeId: "qNcDIi8UWZk", title: "Lane Johnson and Brandon Brooks talk offensive line play" },
];

export const podcasts: Podcast[] = [
  {
    show: "Eagle Eye in the Sky",
    episodes: [
      {
        title: "EESP 347: Training Camp Practice 14",
        embedUrl:
          "https://embed.podcasts.apple.com/us/podcast/eesp-347-training-camp-practice-14/id1012041038?i=1000532322121",
      },
      {
        title: "EESP 346: Training Camp Practice 13",
        embedUrl:
          "https://embed.podcasts.apple.com/us/podcast/eesp-346-training-camp-practice-13/id1012041038?i=1000532220644",
      },
    ],
  },
  {
    show: "Journey to the Draft",
    episodes: [
      {
        title: "JTTD 335: The Top Prospects in the SEC",
        embedUrl:
          "https://embed.podcasts.apple.com/us/podcast/jttd-335-the-top-prospects-in-the-sec/id1012581127?i=1000532266547",
      },
      {
        title: "JTTD 334: The Top Prospects in the Big 10",
        embedUrl:
          "https://embed.podcasts.apple.com/us/podcast/jttd-334-the-top-prospects-in-the-big-10/id1012581127?i=1000531704963",
      },
    ],
  },
];
