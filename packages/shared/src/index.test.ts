import { describe, expect, it } from "vitest";

import { APP_NAME, SUPPORTED_CHANNELS } from "./index";

describe("shared package bootstrap exports", () => {
  it("exposes stable application metadata", () => {
    expect(APP_NAME).toBe("EkJaga AI");
    expect(SUPPORTED_CHANNELS).toContain("website");
    expect(SUPPORTED_CHANNELS).toContain("simulator");
  });
});
