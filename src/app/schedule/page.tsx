import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ScheduleTable } from "@/components/ScheduleTable";
import { SectionHeading } from "@/components/SectionHeading";
import { BYE_WEEK, LINES_AS_OF, preseason, regularSeason, SEASON } from "@/data/schedule";
import { formatLongDate } from "@/lib/format";
import { getTeam } from "@/data/teams";
import { isFavored, payout, projectedRecord } from "@/lib/schedule";

export const metadata: Metadata = { title: "Schedule" };

export default function SchedulePage() {
  const record = projectedRecord(regularSeason);
  const homeGames = regularSeason.filter((g) => g.home).length;
  const favoredIn = regularSeason
    .filter(isFavored)
    .map((g) => `${g.home ? "vs" : "@"} ${getTeam(g.opponent).name}`)
    .join(", ");

  return (
    <>
      <PageHeader eyebrow={`${SEASON} Season`} title="Schedule">
        Every preseason and regular season matchup, with point spreads and odds as of {formatLongDate(LINES_AS_OF)}.
      </PageHeader>

      <Container className="py-12">
        <dl className="mb-12 grid gap-4 sm:grid-cols-3">
          <Stat label="Regular season games" value={String(regularSeason.length)} />
          <Stat label="Home / away" value={`${homeGames} / ${regularSeason.length - homeGames}`} />
          <Stat label="Record if favorites win" value={`${record.wins}-${record.losses}`} />
        </dl>

        <SectionHeading title="Regular Season" />
        <ScheduleTable games={regularSeason} caption={`${SEASON} regular season schedule`} byeWeek={BYE_WEEK} />

        <div className="mt-12">
          <SectionHeading title="Preseason" />
          <ScheduleTable games={preseason} caption={`${SEASON} preseason schedule`} />
          <p className="mt-2 text-xs text-zinc-500">Sportsbooks did not post lines for these preseason games.</p>
        </div>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <Explainer title="How point spreads work">
            A line is the number of points a team is expected to win or lose by. At <strong>-3</strong> a team is
            favored and must win by more than three to cover; at <strong>+3</strong> it must lose by fewer than three
            (or win outright). Landing exactly on the number is a push, and the bet is refunded. Negative Eagles lines
            are shown in green.
          </Explainer>
          <Explainer title="How American odds work">
            Odds describe the payout. At <strong>-110</strong> you risk $110 to win $100, so a $100 bet profits{" "}
            {"$" + payout(-110, 100).toFixed(2)}. At <strong>+110</strong> you risk $100 to win $110. Based on these
            preseason lines, the Eagles were favored in only {record.wins} games ({favoredIn}).
          </Explainer>
        </section>

        <p className="mt-8 text-xs text-zinc-500">
          Lines and odds are shown for entertainment only. If you or someone you know has a gambling problem, call{" "}
          <a href="tel:18004262537" className="underline">
            1-800-GAMBLER
          </a>
          .
        </p>
      </Container>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm border-t-4 border-kelly bg-white p-5 shadow-sm">
      <dt className="font-display text-xs tracking-[0.2em] text-zinc-500 uppercase">{label}</dt>
      <dd className="font-display text-4xl font-bold text-midnight">{value}</dd>
    </div>
  );
}

function Explainer({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-sm bg-white p-5 shadow-sm ring-1 ring-ink/5" open>
      <summary className="cursor-pointer list-none font-display text-xl font-bold tracking-wide uppercase">
        <span className="mr-2 inline-block text-kelly transition group-open:rotate-90">›</span>
        {title}
      </summary>
      <p className="mt-3 text-zinc-700">{children}</p>
    </details>
  );
}
