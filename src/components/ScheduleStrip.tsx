import Link from "next/link";
import { getTeam } from "@/data/teams";
import type { Game } from "@/lib/types";
import { cn } from "@/lib/format";
import { formatGameDate, formatKickoff, formatResult, matchupPrefix, nextGame, outcome } from "@/lib/schedule";
import { TeamMark } from "./TeamBadge";

/** Horizontally scrolling game ribbon, similar to the schedule bar on NFL team sites. */
export function ScheduleStrip({ games }: { games: Game[] }) {
  const next = nextGame(games);
  return (
    <div className="bg-ink">
      <ol className="mx-auto flex max-w-7xl snap-x [scrollbar-width:thin] overflow-x-auto" aria-label="Season schedule">
        {games.map((g) => {
          const team = getTeam(g.opponent);
          const result = formatResult(g);
          const isNext = g === next;
          return (
            <li
              key={g.kickoff}
              className={cn("min-w-40 snap-start border-r border-white/10 last:border-r-0", isNext && "bg-midnight")}
            >
              <Link href="/schedule/" className="flex items-center gap-3 px-4 py-3 text-white hover:bg-white/5">
                <TeamMark code={g.opponent} size="sm" />
                <div className="leading-tight">
                  <p className="font-display text-xs tracking-widest text-silver uppercase">
                    {isNext ? <span className="text-kelly">Next · </span> : null}
                    {g.week ? `Week ${g.week}` : "Preseason"}
                  </p>
                  <p className="font-display text-lg font-bold uppercase">
                    {matchupPrefix(g)} {team.code}
                  </p>
                  {result ? (
                    <p className={cn("text-xs font-semibold", outcome(g) === "W" ? "text-kelly" : "text-silver")}>
                      {result}
                    </p>
                  ) : (
                    <p className="text-xs text-silver">
                      {formatGameDate(g)} · {formatKickoff(g)}
                    </p>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
