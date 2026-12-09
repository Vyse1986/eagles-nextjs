import Image from "next/image";
import Link from "next/link";
import type { FeaturedPlayer } from "@/data/players";

export function PlayerCard({ player }: { player: FeaturedPlayer }) {
  return (
    <Link
      href={`/players/${player.slug}/`}
      className="group relative block overflow-hidden rounded-sm bg-midnight-deep text-white shadow-sm"
    >
      <Image
        src={player.featured.image}
        alt={player.name}
        className="aspect-[4/3] w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep via-midnight-deep/30 to-transparent" />
      <span
        aria-hidden
        className="absolute top-2 right-3 font-display text-6xl font-extrabold text-white/25 group-hover:text-kelly/70"
      >
        {player.number}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="font-display text-sm font-semibold tracking-[0.2em] text-kelly uppercase">{player.position}</p>
        <p className="font-display text-2xl leading-none font-bold uppercase">{player.name}</p>
      </div>
    </Link>
  );
}
