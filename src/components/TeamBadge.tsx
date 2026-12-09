import Image from "next/image";
import { getTeam } from "@/data/teams";

export function TeamBadge({ code, home, size = 28 }: { code: string; home?: boolean; size?: number }) {
  const team = getTeam(code);
  return (
    <span className="inline-flex items-center gap-2">
      <Image src={team.logo} alt="" width={size} height={size} />
      <span>
        {home === false && <span className="text-zinc-500">@ </span>}
        {home === true && <span className="text-zinc-500">vs </span>}
        <span className="font-semibold">
          {team.city} {team.name}
        </span>
      </span>
    </span>
  );
}
