import { describe, expect, it } from "vitest";
import { hasPermission, qualityConstraints } from "./index";

describe("permissions", () => {
  it("allows admins to moderate", () => {
    expect(hasPermission("admin", "moderate")).toBe(true);
  });

  it("denies members from manage", () => {
    expect(hasPermission("member", "manage")).toBe(false);
  });
});

describe("quality profiles", () => {
  it("keeps source profile highest", () => {
    expect(qualityConstraints.source.maxBitrateKbps).toBeGreaterThan(qualityConstraints.high.maxBitrateKbps);
  });
});
