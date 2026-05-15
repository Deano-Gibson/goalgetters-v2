import { Body, Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { createTeamSchema } from "@goalgetters/shared";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard.js";
import { TeamMembershipGuard } from "../auth/team-membership.guard.js";

@ApiTags("teams")
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller("teams")
export class TeamsController {
  @Post()
  createTeam(@Body() body: unknown) {
    return { team: createTeamSchema.parse(body) };
  }

  @Get()
  listTeams() {
    return { teams: [] };
  }

  @Get(":teamId")
  @UseGuards(TeamMembershipGuard)
  getTeam(@Param("teamId") teamId: string) {
    return { teamId };
  }
}
