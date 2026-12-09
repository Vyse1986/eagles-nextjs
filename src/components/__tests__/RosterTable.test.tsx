import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { Player } from "@/lib/types";
import { filterPlayers, RosterTable } from "../RosterTable";

// Fixed fixture so the tests don't break each time the real roster is re-synced.
const players: Player[] = [
  { slug: "saquon-barkley", name: "Saquon Barkley", number: 26, position: "RB", side: "offense" },
  { slug: "devonta-smith", name: "DeVonta Smith", number: 6, position: "WR", side: "offense" },
  { slug: "jordan-mailata", name: "Jordan Mailata", number: 68, position: "LT", side: "offense" },
  { slug: "jalen-carter", name: "Jalen Carter", number: 98, position: "LDE", side: "defense" },
  { slug: "quinyon-mitchell", name: "Quinyon Mitchell", number: 27, position: "RCB", side: "defense" },
];

describe("filterPlayers", () => {
  it("filters by unit", () => {
    expect(filterPlayers(players, "defense", "", "number").map((p) => p.name)).toEqual([
      "Quinyon Mitchell",
      "Jalen Carter",
    ]);
  });

  it("matches names, exact positions and jersey numbers", () => {
    expect(filterPlayers(players, "all", "barkley", "name").map((p) => p.name)).toEqual(["Saquon Barkley"]);
    expect(filterPlayers(players, "all", "lt", "name").map((p) => p.name)).toEqual(["Jordan Mailata"]);
    expect(filterPlayers(players, "all", "98", "name").map((p) => p.name)).toEqual(["Jalen Carter"]);
  });

  it("sorts by jersey number, name or position", () => {
    expect(filterPlayers(players, "all", "", "number").map((p) => p.number)).toEqual([6, 26, 27, 68, 98]);
    expect(filterPlayers(players, "all", "", "name")[0].name).toBe("DeVonta Smith");
    expect(filterPlayers(players, "all", "", "position")[0].position).toBe("LDE");
  });
});

describe("<RosterTable />", () => {
  const rows = () => within(screen.getByRole("table")).getAllByRole("row").slice(1);

  it("shows every player by default", () => {
    render(<RosterTable players={players} />);
    expect(rows()).toHaveLength(players.length);
  });

  it("filters to the offense when the Offense button is pressed", async () => {
    render(<RosterTable players={players} />);
    await userEvent.click(screen.getByRole("button", { name: "Offense" }));
    expect(screen.getByRole("button", { name: "Offense" })).toHaveAttribute("aria-pressed", "true");
    expect(rows()).toHaveLength(3);
    expect(screen.queryByText("Jalen Carter")).not.toBeInTheDocument();
  });

  it("searches and shows an empty state", async () => {
    render(<RosterTable players={players} />);
    await userEvent.type(screen.getByLabelText("Search players"), "mailata");
    expect(rows()).toHaveLength(1);
    await userEvent.type(screen.getByLabelText("Search players"), "zzz");
    expect(screen.getByText(/No players match/)).toBeInTheDocument();
  });

  it("links featured players to their profile page", () => {
    render(<RosterTable players={players} />);
    expect(screen.getByRole("link", { name: "Saquon Barkley" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/players\/saquon-barkley\/?$/),
    );
    expect(screen.queryByRole("link", { name: "Jordan Mailata" })).not.toBeInTheDocument();
  });
});
