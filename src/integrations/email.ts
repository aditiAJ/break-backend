import { AppError } from "../utils/response.js";

export interface SendEmailInput {
  to: string;
  subject: string;
  body: string;
}

/**
 * Phase 1. Provider chosen by GP (SMTP / Resend / SES / Brevo).
 * Called via the BullMQ queue, not inline, so a slow provider never blocks
 * the payment-verify response.
 */
export async function sendEmail(_input: SendEmailInput): Promise<void> {
  throw new AppError(501, "Email provider not configured yet");
}
