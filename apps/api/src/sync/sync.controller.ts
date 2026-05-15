import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { matchdayPushSchema } from "@goalgetters/shared";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard.js";
import { TeamMembershipGuard } from "../auth/team-membership.guard.js";

@ApiTags("sync")
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller("sync/matchday")
export class SyncController {
  @Get("bootstrap")
  @UseGuards(TeamMembershipGuard)
  bootstrap(@Query("teamId") teamId: string) {
    return { teamId, roster: [], events: [], lineups: [], matchEvents: [] };
  }

  @Post("push")
  push(@Body() body: unknown) {
    const batch = matchdayPushSchema.parse(body);
    return { accepted: true, processed: batch.actions.length, duplicateLocalClientIds: [] };
  }
}
