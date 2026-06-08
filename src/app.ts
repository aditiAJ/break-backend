import Fastify, { type FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import rateLimit from "@fastify/rate-limit";
import { env, isProd } from "./config/env.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { ok } from "./utils/response.js";
import { prisma } from "./lib/prisma.js";

import { authRoutes } from "./modules/auth/auth.routes.js";
import { registrationsRoutes } from "./modules/registrations/registrations.routes.js";
import { bugsRoutes } from "./modules/bugs/bugs.routes.js";
import { marshalRoutes } from "./modules/marshal/marshal.routes.js";
import { leaderboardRoutes } from "./modules/leaderboard/leaderboard.routes.js";
import { settingsRoutes } from "./modules/settings/settings.routes.js";

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: isProd
      ? { level: "info" }
      : { level: "debug", transport: { target: "pino-pretty" } },
    trustProxy: true, // behind Nginx
  });

  app.setErrorHandler(errorHandler);

  await app.register(cors, {
    origin: env.CORS_ORIGINS,
    credentials: true,
  });

  await app.register(jwt, { secret: env.JWT_SECRET });

  // Global rate limit; login routes tighten this further in their own config.
  await app.register(rateLimit, {
    max: 120,
    timeWindow: "1 minute",
  });

  // Health check — used by PM2/monitoring and to confirm the DB is reachable.
  app.get("/health", async () => {
    await prisma.$queryRaw`SELECT 1`;
    return ok({ status: "up", env: env.NODE_ENV }, "Healthy");
  });

  // Feature modules under /api.
  await app.register(authRoutes, { prefix: "/api/auth" });
  await app.register(registrationsRoutes, { prefix: "/api/registrations" });
  await app.register(bugsRoutes, { prefix: "/api/bugs" });
  await app.register(marshalRoutes, { prefix: "/api/marshal" });
  await app.register(leaderboardRoutes, { prefix: "/api/leaderboard" });
  await app.register(settingsRoutes, { prefix: "/api/settings" });

  return app;
}
