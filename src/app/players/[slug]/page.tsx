import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { featuredPlayers, getFeaturedPlayer } from "@/data/players";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredPlayers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/players/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const player = getFeaturedPlayer(slug);
  return player ? { title: player.name, description: player.featured.bio[0] } : {};
}

export default async function PlayerPage({ params }: PageProps<"/players/[slug]">) {
  const { slug } = await params;
  const player = getFeaturedPlayer(slug);
  if (!player) notFound();

  const others = featuredPlayers.filter((p) => p.slug !== slug);
  const facts = [
    ["Number", `#${player.number}`],
    ["Position", player.position],
    ["College", player.featured.college],
    ["Drafted", player.featured.drafted],
  ];

  return (
    <>
      <div className="relative overflow-hidden bg-gradient-to-r from-midnight-deep via-midnight to-midnight-dark text-white">
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-16 left-4 font-display text-[18rem] leading-none font-extrabold text-white/5"
        >
          {player.number}
        </span>
        <Container className="relative grid items-center gap-8 py-10 md:grid-cols-2">
          <div>
            <Link
              href="/roster/"
              className="font-display text-sm tracking-widest text-kelly uppercase hover:text-white"
            >
              ← Roster
            </Link>
            <p className="mt-4 font-display text-xl tracking-widest text-silver uppercase">
              #{player.number} · {player.position}
            </p>
            <h1 className="text-6xl leading-none sm:text-7xl">{player.name}</h1>
          </div>
          <Image
            src={player.featured.image}
            alt={player.name}
            priority
            className="w-full rounded-sm shadow-2xl ring-1 ring-white/10"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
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
            {player.featured.bio.map((para) => (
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
                  <Image src={p.featured.image} alt="" className="h-12 w-16 object-cover" sizes="64px" />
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
