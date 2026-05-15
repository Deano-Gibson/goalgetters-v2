import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller.js";
import { SupabaseAuthGuard } from "./supabase-auth.guard.js";
import { TeamMembershipGuard } from "./team-membership.guard.js";

@Module({
  imports: [JwtModule.register({})],
  controllers: [AuthController],
  providers: [SupabaseAuthGuard, TeamMembershipGuard],
  exports: [JwtModule, SupabaseAuthGuard, TeamMembershipGuard]
})
export class AuthModule {}
