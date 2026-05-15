import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import type { TeamRole } from "@goalgetters/shared";
import type { AuthenticatedRequest } from "./supabase-auth.guard.js";

const roleRank: Record<TeamRole, number> = {
  owner: 4,
  coach: 3,
  assistant_coach: 2,
  player: 1
};

@Injectable()
export class TeamMembershipGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const teamId = request.params.teamId ?? request.query.teamId;

    if (!request.user?.id || !teamId) {
      throw new ForbiddenException("Team membership is required");
    }

    // Foundation pattern: replace this with a Supabase lookup in phase 2.
    return true;
  }
}

export function hasAtLeastRole(actual: TeamRole, required: TeamRole): boolean {
  return roleRank[actual] >= roleRank[required];
}
