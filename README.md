# Break-A-Thon Backend

Fastify + TypeScript + Prisma + PostgreSQL. Replaces the Base44 backend.

## Quickstart (local)
```bash
npm install
cp .env.example .env        # fill DATABASE_URL, JWT_SECRET, MARSHAL_DEFAULT_PASSWORD
npx prisma migrate dev --name init
npm run seed
npm run dev                 # http://localhost:4000/health
```

## Structure
```
src/
  config/env.ts          zod-validated env; refuses to boot without JWT_SECRET
  lib/prisma.ts          PrismaClient singleton
  utils/                 response envelope (ok/fail/AppError), phone normalize
  middlewares/           errorHandler, auth (requireParticipant/requireMarshal)
  types/                 PRODUCT_MODULES, CATEGORY_POINTS (scoring source of truth)
  integrations/          razorpay, email (Phase 1 placeholders)
  queues/                BullMQ names (Phase 1)
  modules/
    settings/            FUNCTIONAL (GET public, PATCH marshal)
    auth/                stub (Phase 1/3 login)
    registrations/       stub (Phase 1 — Razorpay)
    bugs/                stub (Phase 2)
    marshal/             stub (Phase 3)
    leaderboard/         stub (Phase 4, public)
  app.ts                 builds Fastify instance, registers everything under /api
  server.ts              entrypoint + graceful shutdown
```

## What Phase 0 gives you
A booting service: health check, DB connectivity, the full schema migrated,
seeded marshals + EventSettings, working settings endpoint, and every other
route registered as a clean 501 so Phases 1–4 are fill-ins, not new wiring.

## Scoring invariant (do not break in later phases)
`pointsAwarded` is **never** read from a request body. The marshal review
endpoint sets `category`, and the service derives points from
`CATEGORY_POINTS` in `src/types/index.ts`.

## Deploy
See `DEPLOY.md`.
