import type { Game } from "@/lib/types";
import { formatGameDate, formatLine, formatOdds, isFavored } from "@/lib/schedule";
import { cn } from "@/lib/format";
import { TeamBadge } from "./TeamBadge";

export function ScheduleTable({ games, caption, byeWeek }: { games: Game[]; caption: string; byeWeek?: number }) {
  const rows: Array<Game | "bye"> = [];
  for (const g of games) {
    if (byeWeek && g.week === byeWeek + 1) rows.push("bye");
    rows.push(g);
  }

  return (
    <div className="overflow-x-auto rounded-sm bg-white shadow-sm ring-1 ring-ink/5">
      <table className="w-full min-w-[640px] text-left text-sm">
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
              Time (ET)
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Line
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Odds
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((g) =>
            g === "bye" ? (
              <tr key="bye" className="bg-zinc-50">
                <td className="px-4 py-3 font-display font-bold">{byeWeek}</td>
                <td colSpan={5} className="px-4 py-3 font-display tracking-widest text-zinc-500 uppercase">
                  Bye week
                </td>
              </tr>
            ) : (
              <tr key={g.date} className="hover:bg-zinc-50">
                <td className="px-4 py-3 font-display font-bold">{g.week ?? "P"}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <time dateTime={g.date}>{formatGameDate(g.date)}</time>
                </td>
                <td className="px-4 py-3">
                  <TeamBadge code={g.opponent} home={g.home} />
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{g.time}</td>
                <td
                  className={cn(
                    "px-4 py-3 text-right font-semibold tabular-nums",
                    isFavored(g) ? "text-green-700" : g.line !== null && "text-zinc-700",
                  )}
                >
                  {formatLine(g.line)}
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{formatOdds(g.odds)}</td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}
