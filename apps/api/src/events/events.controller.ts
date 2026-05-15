import { Body, Controller, Get, Param, Put, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { createEventSchema, saveLineupSchema, updateRsvpSchema } from "@goalgetters/shared";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard.js";
import { TeamMembershipGuard } from "../auth/team-membership.guard.js";

@ApiTags("events")
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller()
export class EventsController {
  @Get("teams/:teamId/events")
  @UseGuards(TeamMembershipGuard)
  listEvents(@Param("teamId") teamId: string) {
    return { teamId, events: [] };
  }

  @Post("teams/:teamId/events")
  @UseGuards(TeamMembershipGuard)
  createEvent(@Param("teamId") teamId: string, @Body() body: unknown) {
    return { teamId, event: createEventSchema.parse(body) };
  }

  @Get("events/:eventId")
  getEvent(@Param("eventId") eventId: string) {
    return { eventId };
  }

  @Put("events/:eventId/rsvp")
  updateRsvp(@Param("eventId") eventId: string, @Body() body: unknown) {
    return { eventId, rsvp: updateRsvpSchema.parse(body) };
  }

  @Get("events/:eventId/attendance")
  getAttendance(@Param("eventId") eventId: string) {
    return { eventId, attendance: [] };
  }

  @Get("events/:eventId/lineup")
  getLineup(@Param("eventId") eventId: string) {
    return { eventId, lineup: null };
  }

  @Put("events/:eventId/lineup")
  saveLineup(@Param("eventId") eventId: string, @Body() body: unknown) {
    return { eventId, lineup: saveLineupSchema.parse(body) };
  }
}
