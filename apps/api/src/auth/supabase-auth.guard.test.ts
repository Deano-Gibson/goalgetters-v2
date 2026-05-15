import { UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { describe, expect, it } from "vitest";
import { SupabaseAuthGuard } from "./supabase-auth.guard.js";

function createContext(authorization?: string) {
  return {
    switchToHttp: () => ({
      getRequest: () => ({
        headers: { authorization }
      })
    })
  };
}

describe("SupabaseAuthGuard", () => {
  it("rejects missing bearer tokens", async () => {
    const guard = new SupabaseAuthGuard(new JwtService());

    await expect(guard.canActivate(createContext() as never)).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it("attaches the authenticated user from a valid JWT", async () => {
    process.env.SUPABASE_JWT_SECRET = "test-secret";
    const jwt = new JwtService();
    const token = await jwt.signAsync(
      { sub: "user-1", email: "coach@example.com", role: "authenticated" },
      { secret: "test-secret" }
    );
    const request = { headers: { authorization: `Bearer ${token}` } };
    const guard = new SupabaseAuthGuard(jwt);
    const context = {
      switchToHttp: () => ({
        getRequest: () => request
      })
    };

    await expect(guard.canActivate(context as never)).resolves.toBe(true);
    expect(request).toMatchObject({
      user: { id: "user-1", email: "coach@example.com", role: "authenticated" }
    });
  });
});
