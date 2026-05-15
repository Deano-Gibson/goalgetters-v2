import { z } from "zod";

export const teamRoleSchema = z.enum(["owner", "coach", "assistant_coach", "player"]);
export const userStatusSchema = z.enum(["active", "inactive", "invited", "suspended"]);
export const eventCategorySchema = z.enum(["match", "training", "meeting", "other"]);
export const eventStyleSchema = z.enum(["home", "away", "neutral"]);
export const rsvpStatusSchema = z.enum(["available", "unavailable", "maybe", "pending"]);
export const lineupFormationSchema = z.enum(["4-3-3", "4-4-2", "3-5-2", "4-2-3-1", "5-3-2"]);
export const lineupSlotRoleSchema = z.enum(["goalkeeper", "defender", "midfielder", "forward", "substitute"]);
export const matchEventTypeSchema = z.enum([
  "goal",
  "assist",
  "yellow_card",
  "red_card",
  "substitution",
  "injury",
  "other"
]);
export const syncActionTypeSchema = z.enum([
  "RSVP_UPDATED",
  "LINEUP_SAVED",
  "MATCH_EVENT_CREATED",
  "MATCH_EVENT_CORRECTED",
  "MATCH_EVENT_DELETED",
  "ATTENDANCE_MARKED"
]);

export const uuidSchema = z.string().uuid();

export const createTeamSchema = z.object({
  name: z.string().trim().min(2).max(120),
  seasonName: z.string().trim().min(2).max(120).optional()
});

export const createPlayerSchema = z.object({
  displayName: z.string().trim().min(2).max(120),
  squadNumber: z.number().int().min(0).max(999).optional(),
  preferredPosition: z.string().trim().max(40).optional()
});

export const createEventSchema = z.object({
  category: eventCategorySchema,
  title: z.string().trim().min(2).max(160),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime().optional(),
  location: z.string().trim().max(200).optional(),
  opponent: z.string().trim().max(120).optional(),
  style: eventStyleSchema.optional()
});

export const updateRsvpSchema = z.object({
  status: rsvpStatusSchema,
  note: z.string().trim().max(500).optional()
});

export const lineupSlotSchema = z.object({
  slotIndex: z.number().int().min(0),
  role: lineupSlotRoleSchema,
  playerId: uuidSchema.nullable(),
  label: z.string().trim().max(40).optional()
});

export const saveLineupSchema = z.object({
  formation: lineupFormationSchema,
  version: z.number().int().nonnegative().optional(),
  slots: z.array(lineupSlotSchema).min(1)
});

export const createMatchEventSchema = z.object({
  playerId: uuidSchema.optional(),
  type: matchEventTypeSchema,
  minute: z.number().int().min(0).max(140).optional(),
  metadata: z.record(z.unknown()).default({}),
  localClientId: z.string().trim().min(1).max(120),
  clientCreatedAt: z.string().datetime(),
  correctionOfEventId: uuidSchema.optional()
});

export const syncActionSchema = z.object({
  type: syncActionTypeSchema,
  localClientId: z.string().trim().min(1).max(120),
  clientCreatedAt: z.string().datetime(),
  payload: z.record(z.unknown())
});

export const matchdayPushSchema = z.object({
  deviceId: z.string().trim().min(1).max(120),
  teamId: uuidSchema,
  actions: z.array(syncActionSchema)
});

export type TeamRole = z.infer<typeof teamRoleSchema>;
export type EventCategory = z.infer<typeof eventCategorySchema>;
export type EventStyle = z.infer<typeof eventStyleSchema>;
export type RsvpStatus = z.infer<typeof rsvpStatusSchema>;
export type LineupFormation = z.infer<typeof lineupFormationSchema>;
export type MatchEventType = z.infer<typeof matchEventTypeSchema>;
export type SyncActionType = z.infer<typeof syncActionTypeSchema>;
export type CreateTeamInput = z.infer<typeof createTeamSchema>;
export type CreatePlayerInput = z.infer<typeof createPlayerSchema>;
export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateRsvpInput = z.infer<typeof updateRsvpSchema>;
export type SaveLineupInput = z.infer<typeof saveLineupSchema>;
export type CreateMatchEventInput = z.infer<typeof createMatchEventSchema>;
export type MatchdayPushInput = z.infer<typeof matchdayPushSchema>;
