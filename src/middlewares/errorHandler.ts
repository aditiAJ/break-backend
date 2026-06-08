import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
import { AppError, fail } from "../utils/response.js";

export function errorHandler(
  error: FastifyError | Error,
  request: FastifyRequest,
  reply: FastifyReply
): void {
  // Our own typed errors.
  if (error instanceof AppError) {
    reply.status(error.statusCode).send(fail(error.message, error.errors));
    return;
  }

  // Validation errors.
  if (error instanceof ZodError) {
    reply.status(422).send(
      fail(
        "Validation failed",
        error.issues.map((i) => ({ path: i.path.join("."), message: i.message }))
      )
    );
    return;
  }

  // Known Prisma errors (e.g. unique constraint).
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      reply.status(409).send(fail("A record with these details already exists"));
      return;
    }
    if (error.code === "P2025") {
      reply.status(404).send(fail("Record not found"));
      return;
    }
  }

  // Fastify validation / rate-limit etc. carry a statusCode.
  const statusCode = (error as FastifyError).statusCode;
  if (statusCode && statusCode < 500) {
    reply.status(statusCode).send(fail(error.message));
    return;
  }

  // Unknown -> log and return a generic 500 (never leak internals).
  request.log.error(error);
  reply.status(500).send(fail("Internal server error"));
}
