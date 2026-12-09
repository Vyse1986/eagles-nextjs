import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const { isActive } = await import("../SiteHeader");

describe("isActive", () => {
  it("matches a section and its children", () => {
    expect(isActive("/news", "/news/")).toBe(true);
    expect(isActive("/news/some-story/", "/news/")).toBe(true);
    expect(isActive("/schedule/", "/news/")).toBe(false);
  });

  it("treats player profiles as part of the roster section", () => {
    expect(isActive("/players/jalen-hurts/", "/roster/")).toBe(true);
  });
});
