import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { featuredPlayers, getFeaturedPlayer, ROSTER_SYNCED_AT } from "@/data/players";
import { SEASON } from "@/data/schedule";
import { formatLongDate } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredPlayers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/players/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const player = getFeaturedPlayer(slug);
  return player ? { title: player.name, description: player.bio[0] } : {};
}

export default async function PlayerPage({ params }: PageProps<"/players/[slug]">) {
  const { slug } = await params;
  const player = getFeaturedPlayer(slug);
  if (!player) notFound();

  const others = featuredPlayers.filter((p) => p.slug !== slug);
  const facts = [
    ["College", player.college ?? "—"],
    ["Drafted", player.draft ?? "Undrafted"],
    ["Experience", player.experience ?? "—"],
    ["Height / Weight", `${player.height} · ${player.weight}`],
  ];

  return (
    <>
      <div className="relative overflow-hidden bg-gradient-to-r from-midnight-deep via-midnight to-midnight-dark text-white">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-6 -bottom-24 font-display text-[22rem] leading-none font-extrabold text-white/5"
        >
          {player.number}
        </span>
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/3 size-96 rotate-12 bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(76_187_23/0.15)_14px_18px)]"
        />
        <Container className="relative py-14">
          <Link href="/roster/" className="font-display text-sm tracking-widest text-kelly uppercase hover:text-white">
            ← Roster
          </Link>
          <p className="mt-6 font-display text-xl tracking-widest text-silver uppercase">
            #{player.number} · {player.position}
          </p>
          <h1 className="text-6xl leading-none sm:text-8xl">{player.name}</h1>

          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {player.seasonStats.map((s) => (
              <div key={s.label} className="border-l-2 border-kelly pl-3">
                <dd className="font-display text-4xl font-bold">{s.value}</dd>
                <dt className="text-xs tracking-wide text-silver uppercase">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-silver">
            {SEASON} regular season, as of {formatLongDate(ROSTER_SYNCED_AT.slice(0, 10))}
          </p>
        </Container>
      </div>

      <div className="bg-white shadow-sm">
        <Container>
          <dl className="grid grid-cols-2 divide-x divide-zinc-100 md:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label} className="px-4 py-5">
                <dt className="font-display text-xs tracking-[0.2em] text-zinc-500 uppercase">{label}</dt>
                <dd className="font-display text-xl font-bold text-midnight uppercase">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <Container className="grid gap-12 py-12 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <h2 className="text-3xl">Biography</h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-zinc-700">
            {player.bio.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
        </article>
        <aside>
          <h2 className="text-2xl">More Spotlights</h2>
          <ul className="mt-4 divide-y divide-zinc-200 rounded-sm bg-white shadow-sm ring-1 ring-ink/5">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/players/${p.slug}/`} className="flex items-center gap-4 p-3 hover:bg-zinc-50">
                  <span className="flex size-12 items-center justify-center rounded-sm bg-midnight font-display text-xl font-bold text-white">
                    {p.number}
                  </span>
                  <span>
                    <span className="block font-display text-xs tracking-widest text-zinc-500 uppercase">
                      {p.position}
                    </span>
                    <span className="font-semibold">{p.name}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </Container>
    </>
  );
}
