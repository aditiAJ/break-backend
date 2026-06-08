import type { FastifyInstance } from "fastify";
import { NotImplemented } from "../../utils/response.js";

/**
 * Phase 1/2/3:
 *   POST /participant/login  -> email + (registered phone as password); requires PAID
 *   POST /marshal/login      -> email + password
 */
export async function authRoutes(app: FastifyInstance): Promise<void> {
  app.post("/participant/login", async () => {
    throw NotImplemented("Participant login");
  });
  app.post("/marshal/login", async () => {
    throw NotImplemented("Marshal login");
  });
}
