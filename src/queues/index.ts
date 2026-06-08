/**
 * Phase 1. BullMQ queues (Redis-backed). Kept out of the boot path in Phase 0
 * so the server runs without Redis. Wire `sendConfirmationEmail` here when the
 * email provider is chosen.
 */
export const QUEUE_NAMES = {
  confirmationEmail: "confirmation-email",
} as const;
