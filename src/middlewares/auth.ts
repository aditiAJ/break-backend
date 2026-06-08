import type { FastifyRequest, FastifyReply, preHandlerHookHandler } from "fastify";
import { AppError } from "../utils/response.js";
import type { AuthClaims, AuthRole } from "../types/index.js";

// Tell @fastify/jwt the shape of our token payload.
declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: AuthClaims;
    user: AuthClaims;
  }
}

function requireRole(role: AuthRole): preHandlerHookHandler {
  return async (request: FastifyRequest, _reply: FastifyReply) => {
    try {
      await request.jwtVerify();
    } catch {
      throw new AppError(401, "Authentication required");
    }
    const claims = request.user as AuthClaims;
    if (!claims || claims.role !== role) {
      throw new AppError(403, "You do not have access to this resource");
    }
  };
}

/** Reject anything without a valid participant token. */
export const requireParticipant = requireRole("participant");

/** Reject anything without a valid marshal token. Participant tokens are denied here. */
export const requireMarshal = requireRole("marshal");
