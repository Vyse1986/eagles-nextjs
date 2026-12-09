import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PlayerCard } from "@/components/PlayerCard";
import { RosterTable } from "@/components/RosterTable";
import { SectionHeading } from "@/components/SectionHeading";
import { featuredPlayers, players } from "@/data/players";
import { SEASON } from "@/data/schedule";

export const metadata: Metadata = { title: "Roster" };

export default function RosterPage() {
  return (
    <>
      <PageHeader eyebrow={`${SEASON} Season`} title="Roster">
        Projected Week 1 starters on offense and defense.
      </PageHeader>
      <Container className="py-12">
        <SectionHeading title="Spotlight" />
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPlayers.map((p) => (
            <PlayerCard key={p.slug} player={p} />
          ))}
        </div>

        <SectionHeading title="Projected Starters" />
        <RosterTable players={players} />

        <p className="mt-8 max-w-3xl text-sm text-zinc-600">
          Teams carry up to 90 players in training camp, but only 53 make the final roster for the regular season. Only
          46 are active on game day, with the offense and defense each starting 11 players. The table above represents
          the players expected to start Week 1; the depth chart changes each week based on performance and injuries.
        </p>
      </Container>
    </>
  );
}
