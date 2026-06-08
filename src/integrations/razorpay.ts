import { env } from "../config/env.js";
import { AppError } from "../utils/response.js";

/**
 * Phase 1. Lazily constructs the Razorpay client so Phase 0 boots without keys.
 * Order creation amount is forced to REGISTRATION_AMOUNT_PAISE server-side.
 */
export function assertRazorpayConfigured(): { keyId: string; keySecret: string } {
  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
    throw new AppError(500, "Razorpay is not configured");
  }
  return { keyId: env.RAZORPAY_KEY_ID, keySecret: env.RAZORPAY_KEY_SECRET };
}

/**
 * Verify the Razorpay payment signature. Implemented in Phase 1 with:
 *   HMAC_SHA256(`${order_id}|${payment_id}`, key_secret) === signature
 */
export function verifyRazorpaySignature(_params: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  throw new AppError(501, "Razorpay signature verification not implemented yet");
}
