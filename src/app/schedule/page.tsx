import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ScheduleTable } from "@/components/ScheduleTable";
import { SectionHeading } from "@/components/SectionHeading";
import { BYE_WEEK, preseason, regularSeason, SEASON, SYNCED_AT } from "@/data/schedule";
import { getTeam } from "@/data/teams";
import { formatLongDate } from "@/lib/format";
import { formatGameDate, formatKickoff, formatRecord, matchupPrefix, nextGame, record } from "@/lib/schedule";

export const metadata: Metadata = { title: "Schedule" };

export default function SchedulePage() {
  const played = regularSeason.filter((g) => g.result);
  const overall = record(regularSeason);
  const home = record(played.filter((g) => g.home));
  const away = record(played.filter((g) => !g.home));
  const pointsFor = played.reduce((sum, g) => sum + (g.result?.eagles ?? 0), 0);
  const pointsAgainst = played.reduce((sum, g) => sum + (g.result?.opponent ?? 0), 0);
  const next = nextGame(regularSeason);

  return (
    <>
      <PageHeader eyebrow={`${SEASON} Season`} title="Schedule">
        Results, kickoff times and TV for every game. Updated {formatLongDate(SYNCED_AT.slice(0, 10))}.
      </PageHeader>

      <Container className="py-12">
        <dl className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Record" value={formatRecord(overall)} />
          <Stat label="Home / Away" value={`${formatRecord(home)} / ${formatRecord(away)}`} />
          <Stat
            label="Points for / against"
            value={`${pointsFor} / ${pointsAgainst}`}
            note={`${pointsFor - pointsAgainst > 0 ? "+" : ""}${pointsFor - pointsAgainst} differential`}
          />
          {next ? (
            <Stat
              label="Next game"
              value={`${matchupPrefix(next)} ${next.opponent}`}
              note={`${getTeam(next.opponent).name} · ${formatGameDate(next)}, ${formatKickoff(next)}`}
            />
          ) : (
            <Stat label="Next game" value="—" note="Regular season complete" />
          )}
        </dl>

        <SectionHeading title="Regular Season" />
        <ScheduleTable games={regularSeason} caption={`${SEASON} regular season schedule`} byeWeek={BYE_WEEK} />

        <div className="mt-12">
          <SectionHeading title="Preseason" />
          <ScheduleTable games={preseason} caption={`${SEASON} preseason schedule`} />
        </div>

        <p className="mt-8 text-xs text-zinc-500">
          Times are Eastern. Late-season kickoff times can move because of NFL flexible scheduling. Schedule data from
          ESPN.
        </p>
      </Container>
    </>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-sm border-t-4 border-kelly bg-white p-5 shadow-sm">
      <dt className="font-display text-xs tracking-[0.2em] text-zinc-500 uppercase">{label}</dt>
      <dd className="font-display text-4xl font-bold text-midnight uppercase">{value}</dd>
      {note && <dd className="mt-1 text-xs text-zinc-500">{note}</dd>}
    </div>
  );
}
