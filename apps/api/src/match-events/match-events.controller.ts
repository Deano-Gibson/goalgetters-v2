import { Body, Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { createMatchEventSchema } from "@goalgetters/shared";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard.js";

@ApiTags("match-events")
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller("events/:eventId/match-events")
export class MatchEventsController {
  @Get()
  listMatchEvents(@Param("eventId") eventId: string) {
    return { eventId, matchEvents: [] };
  }

  @Post()
  createMatchEvent(@Param("eventId") eventId: string, @Body() body: unknown) {
    return { eventId, matchEvent: createMatchEventSchema.parse(body) };
  }

  @Post("batch")
  createMatchEventBatch(@Param("eventId") eventId: string, @Body() body: { items?: unknown[] }) {
    const items = body.items ?? [];
    return { eventId, matchEvents: items.map((item) => createMatchEventSchema.parse(item)) };
  }
}
