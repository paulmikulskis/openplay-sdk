/**
 * Error classes for the OpenPlay Music API SDK
 */

/** Request context for error debugging */
export interface RequestContext {
  method: string;
  url: string;
  headers?: Record<string, string>;
}

/**
 * Base error class for OpenPlay API errors
 */
export class OpenPlayError extends Error {
  name = "OpenPlayError";

  constructor(
    message: string,
    public readonly status: number,
    public readonly code?: string,
    public readonly body?: unknown,
    public readonly requestContext?: RequestContext,
  ) {
    super(message);
    // Maintains proper stack trace for where error was thrown
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

/**
 * Error thrown when rate limit is exceeded (429)
 */
export class RateLimitError extends OpenPlayError {
  override readonly name = "RateLimitError";

  constructor(
    public readonly retryAfter: number,
    message: string,
    body?: unknown,
    requestContext?: RequestContext,
  ) {
    super(message, 429, "RATE_LIMIT_EXCEEDED", body, requestContext);
  }
}

/**
 * Error thrown on concurrent key creation conflict (409)
 *
 * This occurs when attempting to create a record with a protected key
 * (e.g., track ISRC, artist name) that is being created concurrently.
 * The request can be retried and will succeed once the conflicting
 * request completes.
 */
export class ConflictError extends OpenPlayError {
  override readonly name = "ConflictError";

  constructor(
    message: string,
    body?: unknown,
    requestContext?: RequestContext,
  ) {
    super(message, 409, "CONFLICT", body, requestContext);
  }
}

/**
 * Error thrown for validation failures (400)
 */
export class ValidationError extends OpenPlayError {
  override readonly name = "ValidationError";

  constructor(
    message: string,
    public readonly errors?: Array<{ field: string; message: string }>,
    body?: unknown,
    requestContext?: RequestContext,
  ) {
    super(message, 400, "VALIDATION_ERROR", body, requestContext);
  }
}

/**
 * Error thrown when resource is not found (404)
 */
export class NotFoundError extends OpenPlayError {
  override readonly name = "NotFoundError";

  constructor(
    message: string,
    body?: unknown,
    requestContext?: RequestContext,
  ) {
    super(message, 404, "NOT_FOUND", body, requestContext);
  }
}

/**
 * Error thrown for authentication failures (401)
 */
export class AuthenticationError extends OpenPlayError {
  override readonly name = "AuthenticationError";

  constructor(
    message: string,
    body?: unknown,
    requestContext?: RequestContext,
  ) {
    super(message, 401, "UNAUTHORIZED", body, requestContext);
  }
}

/**
 * Error thrown for authorization failures (403)
 */
export class ForbiddenError extends OpenPlayError {
  override readonly name = "ForbiddenError";

  constructor(
    message: string,
    body?: unknown,
    requestContext?: RequestContext,
  ) {
    super(message, 403, "FORBIDDEN", body, requestContext);
  }
}

/**
 * Error thrown for server errors (5xx)
 */
export class ServerError extends OpenPlayError {
  override readonly name = "ServerError";

  constructor(
    message: string,
    status: number,
    body?: unknown,
    requestContext?: RequestContext,
  ) {
    super(message, status, "SERVER_ERROR", body, requestContext);
  }
}

/**
 * Error thrown when request times out
 */
export class TimeoutError extends OpenPlayError {
  override readonly name = "TimeoutError";

  constructor(message: string, requestContext?: RequestContext) {
    super(message, 0, "TIMEOUT", undefined, requestContext);
  }
}

/**
 * Error thrown for network failures
 */
export class NetworkError extends OpenPlayError {
  override readonly name = "NetworkError";

  constructor(
    message: string,
    public readonly cause?: Error,
    requestContext?: RequestContext,
  ) {
    super(message, 0, "NETWORK_ERROR", undefined, requestContext);
  }
}
