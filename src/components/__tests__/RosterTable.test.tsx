import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { players } from "@/data/players";
import { filterPlayers, RosterTable } from "../RosterTable";

describe("filterPlayers", () => {
  it("filters by unit", () => {
    expect(filterPlayers(players, "defense", "", "number").every((p) => p.side === "defense")).toBe(true);
  });

  it("matches names, exact positions and jersey numbers", () => {
    expect(filterPlayers(players, "all", "hurts", "name").map((p) => p.name)).toEqual(["Jalen Hurts"]);
    expect(filterPlayers(players, "all", "qb", "name").map((p) => p.name)).toEqual(["Jalen Hurts"]);
    expect(filterPlayers(players, "all", "91", "name").map((p) => p.name)).toEqual(["Fletcher Cox"]);
  });

  it("sorts by jersey number", () => {
    const numbers = filterPlayers(players, "all", "", "number").map((p) => p.number);
    expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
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
    expect(rows()).toHaveLength(11);
    expect(screen.queryByText("Fletcher Cox")).not.toBeInTheDocument();
  });

  it("searches and shows an empty state", async () => {
    render(<RosterTable players={players} />);
    await userEvent.type(screen.getByLabelText("Search players"), "kelce");
    expect(rows()).toHaveLength(1);
    await userEvent.type(screen.getByLabelText("Search players"), "zzz");
    expect(screen.getByText(/No players match/)).toBeInTheDocument();
  });

  it("links featured players to their profile page", () => {
    render(<RosterTable players={players} />);
    expect(screen.getByRole("link", { name: "Jalen Hurts" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/players\/jalen-hurts\/?$/),
    );
  });
});
