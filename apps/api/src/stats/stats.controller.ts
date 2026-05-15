import { Controller, Get, Param, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard.js";
import { TeamMembershipGuard } from "../auth/team-membership.guard.js";

@ApiTags("stats")
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard, TeamMembershipGuard)
@Controller("teams/:teamId/stats")
export class StatsController {
  @Get()
  getTeamStats(@Param("teamId") teamId: string) {
    return { teamId, team: {}, players: [] };
  }
}
