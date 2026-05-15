import { describe, expect, it } from "vitest";
import { hasAtLeastRole } from "./team-membership.guard.js";

describe("team role ranking", () => {
  it("allows coaches to perform player-level actions", () => {
    expect(hasAtLeastRole("coach", "player")).toBe(true);
  });

  it("does not allow players to perform coach-level actions", () => {
    expect(hasAtLeastRole("player", "coach")).toBe(false);
  });
});
