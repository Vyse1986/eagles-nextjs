import type { Game } from "@/lib/types";
import { cn } from "@/lib/format";
import { formatGameDate, formatKickoff, formatResult, matchupPrefix, nextGame, outcome } from "@/lib/schedule";
import { TeamBadge } from "./TeamBadge";

const outcomeStyle = { W: "bg-green-100 text-green-800", L: "bg-red-50 text-red-700", T: "bg-zinc-100 text-zinc-700" };

export function ScheduleTable({ games, caption, byeWeek }: { games: Game[]; caption: string; byeWeek?: number }) {
  const next = nextGame(games);
  const rows: Array<Game | "bye"> = [];
  for (const g of games) {
    if (byeWeek && g.week === byeWeek + 1) rows.push("bye");
    rows.push(g);
  }

  return (
    <div className="overflow-x-auto rounded-sm bg-white shadow-sm ring-1 ring-ink/5">
      <table className="w-full min-w-[680px] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-midnight font-display text-sm tracking-widest text-white uppercase">
          <tr>
            <th scope="col" className="px-4 py-3">
              Wk
            </th>
            <th scope="col" className="px-4 py-3">
              Date
            </th>
            <th scope="col" className="px-4 py-3">
              Opponent
            </th>
            <th scope="col" className="px-4 py-3">
              Result / Time (ET)
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              TV
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((g) => {
            if (g === "bye") {
              return (
                <tr key="bye" className="bg-zinc-50">
                  <td className="px-4 py-3 font-display font-bold">{byeWeek}</td>
                  <td colSpan={4} className="px-4 py-3 font-display tracking-widest text-zinc-500 uppercase">
                    Bye week
                  </td>
                </tr>
              );
            }
            const o = outcome(g);
            const isNext = g === next;
            return (
              <tr key={g.kickoff} className={cn("hover:bg-zinc-50", isNext && "bg-kelly/10 hover:bg-kelly/15")}>
                <td className="px-4 py-3 font-display font-bold">{g.week ?? "P"}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <time dateTime={g.kickoff}>{formatGameDate(g)}</time>
                </td>
                <td className="px-4 py-3">
                  <TeamBadge code={g.opponent} prefix={matchupPrefix(g)} />
                  {g.neutralSite && g.venue && <span className="ml-2 text-xs text-zinc-500">({g.venue})</span>}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {o ? (
                    <span className={cn("rounded-sm px-2 py-0.5 font-semibold tabular-nums", outcomeStyle[o])}>
                      {formatResult(g)}
                    </span>
                  ) : (
                    <span>
                      {isNext && (
                        <span className="mr-2 font-display text-xs font-bold tracking-widest text-green-700 uppercase">
                          Next
                        </span>
                      )}
                      {formatKickoff(g)}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right text-zinc-600">{g.tv.join(", ") || "TBD"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
