"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { isFeatured } from "@/data/players";
import type { Player, Side } from "@/lib/types";
import { cn } from "@/lib/format";

type Filter = "all" | Side;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "offense", label: "Offense" },
  { value: "defense", label: "Defense" },
];

export type SortKey = "number" | "name" | "position";

export function filterPlayers(players: Player[], filter: Filter, query: string, sort: SortKey): Player[] {
  const q = query.trim().toLowerCase();
  return players
    .filter((p) => filter === "all" || p.side === filter)
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.position.toLowerCase() === q || String(p.number) === q)
    .sort((a, b) => {
      if (sort === "number") return a.number - b.number;
      return a[sort].localeCompare(b[sort]);
    });
}

export function RosterTable({ players }: { players: Player[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("number");

  const visible = useMemo(() => filterPlayers(players, filter, query, sort), [players, filter, query, sort]);

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter by unit"
          className="inline-flex rounded-sm bg-white p-1 shadow-sm ring-1 ring-ink/5"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "rounded-sm px-4 py-1.5 font-display text-sm font-semibold tracking-widest uppercase transition",
                filter === f.value ? "bg-midnight text-white" : "text-zinc-600 hover:text-midnight",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <label className="sr-only" htmlFor="roster-search">
            Search players
          </label>
          <input
            id="roster-search"
            type="search"
            placeholder="Search name, position or #"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-sm border-0 bg-white px-3 py-2 text-sm shadow-sm ring-1 ring-ink/10 focus:ring-2 focus:ring-midnight sm:w-64"
          />
          <label className="sr-only" htmlFor="roster-sort">
            Sort by
          </label>
          <select
            id="roster-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-sm border-0 bg-white px-3 py-2 text-sm shadow-sm ring-1 ring-ink/10"
          >
            <option value="number">Sort: Number</option>
            <option value="name">Sort: Name</option>
            <option value="position">Sort: Position</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-sm bg-white shadow-sm ring-1 ring-ink/5">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Projected starters</caption>
          <thead className="bg-midnight font-display text-sm tracking-widest text-white uppercase">
            <tr>
              <th scope="col" className="w-16 px-4 py-3">
                #
              </th>
              <th scope="col" className="px-4 py-3">
                Name
              </th>
              <th scope="col" className="px-4 py-3">
                Pos
              </th>
              <th scope="col" className="hidden px-4 py-3 sm:table-cell">
                Unit
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {visible.map((p) => (
              <tr key={p.slug} className="hover:bg-zinc-50">
                <td className="px-4 py-3 font-display text-lg font-bold text-midnight">{p.number}</td>
                <td className="px-4 py-3 font-semibold">
                  {isFeatured(p.slug) ? (
                    <Link
                      href={`/players/${p.slug}/`}
                      className="text-midnight underline decoration-kelly decoration-2 underline-offset-4 hover:text-kelly"
                    >
                      {p.name}
                    </Link>
                  ) : (
                    p.name
                  )}
                </td>
                <td className="px-4 py-3">{p.position}</td>
                <td className="hidden px-4 py-3 capitalize sm:table-cell">{p.side}</td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-zinc-500">
                  No players match “{query}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-zinc-500" aria-live="polite">
        Showing {visible.length} of {players.length} players
      </p>
    </div>
  );
}
