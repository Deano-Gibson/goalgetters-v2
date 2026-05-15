import { Controller, Param, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { SupabaseAuthGuard } from "../auth/supabase-auth.guard.js";
import { TeamMembershipGuard } from "../auth/team-membership.guard.js";

@ApiTags("invites")
@Controller()
export class InvitesController {
  @Post("teams/:teamId/invites")
  @ApiBearerAuth()
  @UseGuards(SupabaseAuthGuard, TeamMembershipGuard)
  createInvite(@Param("teamId") teamId: string) {
    return { teamId, code: "pending-implementation" };
  }

  @Post("invites/:code/join")
  @ApiBearerAuth()
  @UseGuards(SupabaseAuthGuard)
  joinInvite(@Param("code") code: string) {
    return { code, joined: true };
  }
}
