import { describe, expect, it } from "vitest";
import {
  createMatchEventSchema,
  createTeamSchema,
  lineupFormationSchema,
  matchdayPushSchema
} from "./index.js";

describe("shared schemas", () => {
  it("validates team creation input", () => {
    expect(createTeamSchema.parse({ name: "U13 Falcons" })).toEqual({ name: "U13 Falcons" });
  });

  it("keeps the v1 lineup formations in the contract", () => {
    expect(lineupFormationSchema.options).toContain("4-3-3");
    expect(lineupFormationSchema.options).toContain("4-2-3-1");
  });

  it("requires match events to include retry-safe local client ids", () => {
    expect(() =>
      createMatchEventSchema.parse({
        type: "goal",
        clientCreatedAt: "2026-05-15T15:00:00.000Z"
      })
    ).toThrow();
  });

  it("validates matchday sync batches", () => {
    const batch = matchdayPushSchema.parse({
      deviceId: "ios-device-1",
      teamId: "e52e3db3-5c4a-4eb8-9b01-e2caa97e8e38",
      actions: [
        {
          type: "MATCH_EVENT_CREATED",
          localClientId: "local-1",
          clientCreatedAt: "2026-05-15T15:00:00.000Z",
          payload: { type: "goal" }
        }
      ]
    });

    expect(batch.actions).toHaveLength(1);
  });
});
