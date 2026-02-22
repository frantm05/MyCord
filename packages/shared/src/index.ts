export type RoleName = "owner" | "admin" | "mod" | "member";

export type ChannelPermission =
  | "view"
  | "write"
  | "manage"
  | "moderate"
  | "join_voice"
  | "stream";

export const rolePermissionDefaults: Record<RoleName, ChannelPermission[]> = {
  owner: ["view", "write", "manage", "moderate", "join_voice", "stream"],
  admin: ["view", "write", "manage", "moderate", "join_voice", "stream"],
  mod: ["view", "write", "moderate", "join_voice"],
  member: ["view", "write", "join_voice"]
};

export function hasPermission(role: RoleName, permission: ChannelPermission): boolean {
  return rolePermissionDefaults[role].includes(permission);
}

export type QualityProfile = "auto" | "high" | "source";

export const qualityConstraints = {
  auto: { maxBitrateKbps: 1200, maxHeight: 720 },
  high: { maxBitrateKbps: 2500, maxHeight: 1080 },
  source: { maxBitrateKbps: 8000, maxHeight: 2160 }
} as const;
