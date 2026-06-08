/**
 * Standardized API envelope.
 *   success: { success: true, message, data }
 *   error:   { success: false, message, errors }
 */

export interface SuccessEnvelope<T> {
  success: true;
  message: string;
  data: T;
}

export interface ErrorEnvelope {
  success: false;
  message: string;
  errors: unknown[];
}

export function ok<T>(data: T, message = "Success"): SuccessEnvelope<T> {
  return { success: true, message, data };
}

export function fail(message: string, errors: unknown[] = []): ErrorEnvelope {
  return { success: false, message, errors };
}

/**
 * Throw this anywhere to produce a clean, envelope-shaped error response.
 * The centralized error handler converts it.
 */
export class AppError extends Error {
  statusCode: number;
  errors: unknown[];

  constructor(statusCode: number, message: string, errors: unknown[] = []) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export const NotImplemented = (feature: string) =>
  new AppError(501, `${feature} is not implemented yet`);
