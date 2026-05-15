import { Body, Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { createPlayerSchema } from "@goalgetters/shared";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard.js";
import { TeamMembershipGuard } from "../auth/team-membership.guard.js";

@ApiTags("roster")
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard, TeamMembershipGuard)
@Controller("teams/:teamId/roster")
export class RosterController {
  @Get()
  listRoster(@Param("teamId") teamId: string) {
    return { teamId, players: [] };
  }

  @Post("../players")
  createPlayer(@Param("teamId") teamId: string, @Body() body: unknown) {
    return { teamId, player: createPlayerSchema.parse(body) };
  }
}
