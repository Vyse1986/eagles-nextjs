import Image from "next/image";
import Link from "next/link";
import { getTeam } from "@/data/teams";
import type { Game } from "@/lib/types";
import { formatGameDate } from "@/lib/schedule";

/** Horizontally scrolling game ribbon, similar to the schedule bar on NFL team sites. */
export function ScheduleStrip({ games }: { games: Game[] }) {
  return (
    <div className="bg-ink">
      <ol className="mx-auto flex max-w-7xl snap-x [scrollbar-width:thin] overflow-x-auto" aria-label="Upcoming games">
        {games.map((g) => {
          const team = getTeam(g.opponent);
          return (
            <li key={g.date} className="min-w-40 snap-start border-r border-white/10 last:border-r-0">
              <Link href="/schedule/" className="flex items-center gap-3 px-4 py-3 text-white hover:bg-white/5">
                <Image src={team.logo} alt="" width={32} height={32} />
                <div className="leading-tight">
                  <p className="font-display text-xs tracking-widest text-silver uppercase">
                    {g.week ? `Week ${g.week}` : "Preseason"}
                  </p>
                  <p className="font-display text-lg font-bold uppercase">
                    {g.home ? "vs" : "@"} {team.code}
                  </p>
                  <p className="text-xs text-silver">
                    {formatGameDate(g.date)} · {g.time}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
