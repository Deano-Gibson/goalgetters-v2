import { describe, expect, it } from "vitest";
import { parseMobileEnv } from "@goalgetters/config";

describe("mobile env validation", () => {
  it("accepts required Expo public config", () => {
    expect(
      parseMobileEnv({
        EXPO_PUBLIC_API_BASE_URL: "http://localhost:3000/api/v1",
        EXPO_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
        EXPO_PUBLIC_SUPABASE_ANON_KEY: "anon"
      })
    ).toMatchObject({
      EXPO_PUBLIC_API_BASE_URL: "http://localhost:3000/api/v1"
    });
  });
});
