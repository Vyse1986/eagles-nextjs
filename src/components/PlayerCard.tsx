import Image from "next/image";
import Link from "next/link";
import type { FeaturedPlayer } from "@/lib/types";

/** Player card: headshot in front of an oversized jersey number, like a team-site player tile. */
export function PlayerCard({ player }: { player: FeaturedPlayer }) {
  return (
    <Link
      href={`/players/${player.slug}/`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-sm bg-gradient-to-br from-midnight via-midnight-dark to-midnight-deep text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(76_187_23/0.12)_14px_18px)] opacity-0 transition group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="absolute -top-4 -right-2 font-display text-[9rem] leading-none font-extrabold text-white/10 transition group-hover:text-kelly/40"
      >
        {player.number}
      </span>
      {player.headshot && (
        <Image
          src={player.headshot}
          alt={player.name}
          placeholder="blur"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-auto object-contain object-bottom transition duration-500 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep via-midnight-deep/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="font-display text-sm font-semibold tracking-[0.2em] text-kelly uppercase">
          #{player.number} · {player.position}
        </p>
        <p className="font-display text-2xl leading-none font-bold uppercase">{player.name}</p>
        {player.seasonStats[0] && (
          <p className="mt-2 text-xs text-silver">
            {player.seasonStats
              .slice(0, 2)
              .map((s) => `${s.value} ${s.label.toLowerCase()}`)
              .join(" · ")}
          </p>
        )}
      </div>
    </Link>
  );
}
