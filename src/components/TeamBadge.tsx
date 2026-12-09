import { getTeam } from "@/data/teams";
import { cn } from "@/lib/format";

/** A circular badge in the team's primary color. Used instead of trademarked logos. */
export function TeamMark({ code, size = "md" }: { code: string; size?: "sm" | "md" }) {
  const team = getTeam(code);
  return (
    <span
      aria-hidden
      style={{ backgroundColor: team.color }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold tracking-wide text-white ring-2 ring-white/20",
        size === "sm" ? "size-8 text-[11px]" : "size-9 text-xs",
      )}
    >
      {team.code}
    </span>
  );
}

export function TeamBadge({ code, prefix }: { code: string; prefix?: string }) {
  const team = getTeam(code);
  return (
    <span className="inline-flex items-center gap-2">
      <TeamMark code={code} />
      <span>
        {prefix && <span className="text-zinc-500">{prefix} </span>}
        <span className="font-semibold">
          {team.location} {team.name}
        </span>
      </span>
    </span>
  );
}
