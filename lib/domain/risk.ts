export type RiskFlags = unknown;

export function hasRiskFlags(flags: RiskFlags): boolean {
  if (!flags || typeof flags !== "object") return false;
  return Object.values(flags).some(Boolean);
}

export function normalizeRiskFlags(flags: RiskFlags): Record<string, unknown> {
  if (!flags || typeof flags !== "object") return {};
  return flags as Record<string, unknown>;
}
