import "dotenv/config";
import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGINS: z
    .string()
    .default("http://localhost:5173")
    .transform((s) =>
      s
        .split(",")
        .map((o) => o.trim())
        .filter(Boolean)
    ),

  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),

  // No fallback default — the server must refuse to boot without a real secret.
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be set and at least 32 chars"),
  JWT_PARTICIPANT_TTL: z.string().default("12h"),
  JWT_MARSHAL_TTL: z.string().default("12h"),

  // Razorpay / email / redis / uploads are consumed in later phases.
  // Marked optional here so Phase 0 boots without them, but the modules that
  // use them validate their own presence at point of use.
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  REGISTRATION_AMOUNT_PAISE: z.coerce.number().int().positive().default(14900),

  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().int().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  EMAIL_FROM: z.string().optional(),

  REDIS_URL: z.string().optional(),

  UPLOAD_DIR: z.string().default("/var/breakathon/uploads"),
  UPLOAD_PUBLIC_BASE_URL: z.string().optional(),
  MAX_UPLOAD_MB: z.coerce.number().int().positive().default(15),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  // Fail loud and early. Do not start a server with a broken config.
  console.error("❌ Invalid environment configuration:");
  for (const issue of parsed.error.issues) {
    console.error(`  - ${issue.path.join(".")}: ${issue.message}`);
  }
  process.exit(1);
}

export const env = parsed.data;
export const isProd = env.NODE_ENV === "production";
