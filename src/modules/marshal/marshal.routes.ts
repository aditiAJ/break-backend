import type { FastifyInstance } from "fastify";
import { NotImplemented } from "../../utils/response.js";
import { requireMarshal } from "../../middlewares/auth.js";

/**
 * Phase 3:
 *   GET   /bugs                 -> review queue
 *   PATCH /bugs/:id             -> set status + category; server derives points
 *   GET   /registrations        -> list registrations + payment status
 *   POST  /checkin/:participantId
 */
export async function marshalRoutes(app: FastifyInstance): Promise<void> {
  app.get("/bugs", { preHandler: requireMarshal }, async () => {
    throw NotImplemented("Review queue");
  });
  app.patch("/bugs/:id", { preHandler: requireMarshal }, async () => {
    throw NotImplemented("Review bug");
  });
  app.get("/registrations", { preHandler: requireMarshal }, async () => {
    throw NotImplemented("List registrations");
  });
  app.post("/checkin/:participantId", { preHandler: requireMarshal }, async () => {
    throw NotImplemented("Check-in");
  });
}
