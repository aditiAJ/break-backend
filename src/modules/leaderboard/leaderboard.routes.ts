import type { FastifyInstance } from "fastify";
import { NotImplemented } from "../../utils/response.js";

/**
 * Phase 4:
 *   GET /  -> PUBLIC. sum(pointsAwarded) where status=VALIDATED, grouped by participant, desc.
 */
export async function leaderboardRoutes(app: FastifyInstance): Promise<void> {
  app.get("/", async () => {
    throw NotImplemented("Leaderboard");
  });
}
