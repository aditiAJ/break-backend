import type { FastifyInstance } from "fastify";
import { NotImplemented } from "../../utils/response.js";
import { requireParticipant } from "../../middlewares/auth.js";

/**
 * Phase 2:
 *   POST /        -> submit bug (multipart with screenshot)
 *   GET  /mine    -> participant's own reports + status + points
 */
export async function bugsRoutes(app: FastifyInstance): Promise<void> {
  app.post("/", { preHandler: requireParticipant }, async () => {
    throw NotImplemented("Submit bug");
  });
  app.get("/mine", { preHandler: requireParticipant }, async () => {
    throw NotImplemented("My reports");
  });
}
