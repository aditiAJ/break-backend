import { BugCategory } from "@prisma/client";

/**
 * Products being bug-hunted. Kept as a code constant (not a DB enum) so the
 * list can change without a migration. Confirm this matches the products on event day.
 */
export const PRODUCT_MODULES = [
  "Customer App",
  "Admin Dashboard",
  "Delivery Partner App",
  "Production Dashboard",
  "Route Management",
  "Subscription Management",
  "Payment System",
  "Wallet System",
  "Notification System",
] as const;

export type ProductModule = (typeof PRODUCT_MODULES)[number];

/**
 * Category -> points. The ONLY source of truth for scoring.
 * Marshal sets `category`; the server derives `pointsAwarded` from this map.
 * No endpoint ever accepts `pointsAwarded` from a client.
 * Adjust the numbers freely — ratios matter more than absolutes.
 */
export const CATEGORY_POINTS: Record<BugCategory, number> = {
  LAUNCH_BLOCKER: 50,
  CRITICAL: 30,
  MEDIUM: 15,
  LOW: 5,
  UX: 3,
  NEW_FEATURE: 3,
};

export type AuthRole = "participant" | "marshal";

export interface AuthClaims {
  sub: string; // participant.id or marshal.id
  role: AuthRole;
}
