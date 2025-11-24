// Application constants

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const EXCEPTION_STATUSES = [
  "open",
  "assigned",
  "in_review",
  "resolved",
  "dismissed",
] as const;

export const EXCEPTION_SEVERITIES = [
  "low",
  "medium",
  "high",
  "critical",
] as const;

export const EXCEPTION_TYPES = [
  "low_confidence",
  "validation_failure",
  "rule_violation",
  "error",
  "manual_flag",
] as const;

export const RESOLUTION_TYPES = [
  "approved",
  "rejected",
  "needs_correction",
  "dismissed",
] as const;
