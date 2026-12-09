import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PlayerCard } from "@/components/PlayerCard";
import { RosterTable } from "@/components/RosterTable";
import { SectionHeading } from "@/components/SectionHeading";
import { featuredPlayers, injuredReserve, players, ROSTER_SYNCED_AT } from "@/data/players";
import { SEASON } from "@/data/schedule";
import { formatLongDate } from "@/lib/format";

export const metadata: Metadata = { title: "Roster" };

export default function RosterPage() {
  return (
    <>
      <PageHeader eyebrow={`${SEASON} Season`} title="Roster">
        Current starters on offense and defense from the team depth chart, updated{" "}
        {formatLongDate(ROSTER_SYNCED_AT.slice(0, 10))}.
      </PageHeader>
      <Container className="py-12">
        <SectionHeading title="Spotlight" />
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPlayers.map((p) => (
            <PlayerCard key={p.slug} player={p} />
          ))}
        </div>

        <SectionHeading title="Starting Lineup" />
        <RosterTable players={players} />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <section className="lg:col-span-1">
            <h2 className="text-2xl">Injured Reserve</h2>
            <ul className="mt-3 divide-y divide-zinc-200 rounded-sm bg-white shadow-sm ring-1 ring-ink/5">
              {injuredReserve.map((p) => (
                <li key={p.name} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                  <span className="w-8 font-display text-lg font-bold text-midnight">{p.number}</span>
                  <span className="flex-1 font-semibold">{p.name}</span>
                  <span className="text-zinc-500">{p.position}</span>
                </li>
              ))}
            </ul>
          </section>
          <p className="max-w-3xl self-end text-sm text-zinc-600 lg:col-span-2">
            Teams carry 53 players on the active roster during the regular season, plus a practice squad. Up to 48 are
            active on game day, with the offense and defense each starting 11. The lineup above is the team&apos;s base
            offense (three receivers, one tight end) and base 3-4 defense; it changes week to week with performance and
            injuries.
          </p>
        </div>
      </Container>
    </>
  );
}
