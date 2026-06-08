import type { FastifyInstance } from "fastify";
import { NotImplemented } from "../../utils/response.js";

/**
 * Phase 1 (critical path):
 *   POST /            -> validate, create Participant(PENDING), create Razorpay order
 *   POST /verify      -> verify Razorpay signature, mark PAID, assign code, enqueue email
 */
export async function registrationsRoutes(app: FastifyInstance): Promise<void> {
  app.post("/", async () => {
    throw NotImplemented("Create registration");
  });
  app.post("/verify", async () => {
    throw NotImplemented("Verify payment");
  });
}
