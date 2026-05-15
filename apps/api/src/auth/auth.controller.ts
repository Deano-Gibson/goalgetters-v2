import { Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import type { AuthenticatedRequest } from "./supabase-auth.guard.js";
import { SupabaseAuthGuard } from "./supabase-auth.guard.js";

@ApiTags("auth")
@Controller()
export class AuthController {
  @Post("auth/session")
  createSession() {
    return { ok: true };
  }

  @Get("me")
  @ApiBearerAuth()
  @UseGuards(SupabaseAuthGuard)
  getMe(@Req() request: AuthenticatedRequest) {
    return { user: request.user };
  }
}
