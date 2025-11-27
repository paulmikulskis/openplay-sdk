/**
 * HTTP client for OpenPlay Music API
 * Handles authentication, retries, and error handling
 */

import {
  AuthenticationError,
  ConflictError,
  ForbiddenError,
  NetworkError,
  NotFoundError,
  OpenPlayError,
  RateLimitError,
  ServerError,
  TimeoutError,
  ValidationError,
} from "./errors";

/**
 * Default base URL for the OpenPlay Music API (Production)
 *
 * Use STAGING_BASE_URL for development/testing environments.
 */
export const DEFAULT_BASE_URL = "https://api.openplay.io";

/**
 * Staging base URL for the OpenPlay Music API
 *
 * Use this for development and testing:
 * ```typescript
 * import { createClient, STAGING_BASE_URL } from 'openplay-sdk/sdk'
 *
 * const client = createClient({
 *   apiKeyId: 'your-key',
 *   apiSecretKey: 'your-secret',
 *   baseUrl: STAGING_BASE_URL,
 * })
 * ```
 */
export const STAGING_BASE_URL = "https://vers1ons.opstaging.com";

/** Default timeout in milliseconds */
export const DEFAULT_TIMEOUT = 30000;

/** Default maximum retries */
export const DEFAULT_MAX_RETRIES = 3;

/** HTTP client configuration */
export interface HttpClientConfig {
  /** Base URL for API requests */
  baseUrl?: string;
  /** API Key ID for Basic Authentication */
  apiKeyId: string;
  /** API Secret Key for Basic Authentication */
  apiSecretKey: string;
  /** Request timeout in milliseconds */
  timeout?: number;
  /** Maximum number of retries for failed requests */
  maxRetries?: number;
  /** Hook called before each request */
  onRequest?: (request: Request) => void;
  /** Hook called after each response */
  onResponse?: (response: Response) => void;
}

/** Options for individual requests */
export interface HttpRequestOptions {
  /** Override default timeout */
  timeout?: number;
  /** AbortSignal for request cancellation */
  signal?: AbortSignal;
  /** Skip retry logic */
  noRetry?: boolean;
}

/** Binary data types supported for upload */
export type BinaryData = Blob | Buffer | ArrayBuffer | Uint8Array;

/** Check if value is binary data */
function isBinaryData(value: unknown): value is BinaryData {
  return (
    value instanceof Blob ||
    value instanceof ArrayBuffer ||
    ArrayBuffer.isView(value)
  );
}

/** Get size of binary data */
function getBinarySize(data: BinaryData): number {
  if (data instanceof Blob) {
    return data.size;
  }
  if (data instanceof ArrayBuffer) {
    return data.byteLength;
  }
  // Uint8Array and Buffer both have byteLength
  return data.byteLength;
}

/** Convert binary data to fetch body */
function toFetchBody(data: BinaryData): BodyInit {
  if (data instanceof Blob) {
    return data;
  }
  if (data instanceof ArrayBuffer) {
    return data;
  }
  // For typed arrays, extract the underlying ArrayBuffer slice
  const sliced = data.buffer.slice(
    data.byteOffset,
    data.byteOffset + data.byteLength,
  );

  // Ensure we have an ArrayBuffer (not SharedArrayBuffer)
  if (!(sliced instanceof ArrayBuffer)) {
    throw new Error("Unexpected SharedArrayBuffer in binary upload");
  }

  return sliced;
}

/** Idempotent HTTP methods that are safe to retry */
const IDEMPOTENT_METHODS = new Set(["GET", "HEAD", "OPTIONS", "PUT", "DELETE"]);

/** HTTP status codes that should trigger a retry */
const RETRYABLE_STATUS_CODES = new Set([429, 500, 502, 503, 504]);

/**
 * Calculate delay for exponential backoff
 */
function calculateBackoff(attempt: number, baseDelayMs = 1000): number {
  // Exponential backoff with jitter: base * 2^attempt + random jitter
  const exponentialDelay = baseDelayMs * Math.pow(2, attempt);
  const jitter = Math.random() * 1000;
  return Math.min(exponentialDelay + jitter, 30000); // Cap at 30 seconds
}

/**
 * Sleep for a specified duration
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * HTTP client for making authenticated requests to the OpenPlay Music API
 */
export class HttpClient {
  private readonly baseUrl: string;
  private readonly authHeader: string;
  private readonly timeout: number;
  private readonly maxRetries: number;
  private readonly onRequest?: (request: Request) => void;
  private readonly onResponse?: (response: Response) => void;

  constructor(config: HttpClientConfig) {
    this.baseUrl = config.baseUrl ?? DEFAULT_BASE_URL;
    this.timeout = config.timeout ?? DEFAULT_TIMEOUT;
    this.maxRetries = config.maxRetries ?? DEFAULT_MAX_RETRIES;
    this.onRequest = config.onRequest;
    this.onResponse = config.onResponse;

    // Create Basic Authentication header
    const credentials = `${config.apiKeyId}:${config.apiSecretKey}`;
    this.authHeader = `Basic ${Buffer.from(credentials).toString("base64")}`;
  }

  /**
   * Build full URL from path
   */
  private buildUrl(path: string, params?: Record<string, unknown>): string {
    // Ensure path starts with /
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const url = new URL(normalizedPath, this.baseUrl);

    // Add query parameters
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null) continue;

        if (Array.isArray(value)) {
          // Handle array parameters (e.g., filters[label][])
          for (const item of value) {
            url.searchParams.append(key, String(item));
          }
        } else if (typeof value === "object") {
          // Handle nested objects (e.g., filters[created_at][from])
          for (const [nestedKey, nestedValue] of Object.entries(value)) {
            if (nestedValue !== undefined && nestedValue !== null) {
              url.searchParams.append(
                `${key}[${nestedKey}]`,
                String(nestedValue),
              );
            }
          }
        } else {
          url.searchParams.append(key, String(value));
        }
      }
    }

    return url.toString();
  }

  /**
   * Parse error response and throw appropriate error type
   */
  private async handleErrorResponse(
    response: Response,
    method: string,
    url: string,
  ): Promise<never> {
    const requestContext = { method, url };
    let body: unknown;

    try {
      body = await response.json();
    } catch {
      body = await response.text().catch(() => undefined);
    }

    const message =
      typeof body === "object" && body !== null && "error" in body
        ? String((body as Record<string, unknown>).error)
        : `HTTP ${response.status}: ${response.statusText}`;

    switch (response.status) {
      case 400:
        throw new ValidationError(message, undefined, body, requestContext);

      case 401:
        throw new AuthenticationError(message, body, requestContext);

      case 403:
        throw new ForbiddenError(message, body, requestContext);

      case 404:
        throw new NotFoundError(message, body, requestContext);

      case 409:
        throw new ConflictError(message, body, requestContext);

      case 429: {
        const retryAfter = parseInt(
          response.headers.get("Retry-After") ?? "5",
          10,
        );
        throw new RateLimitError(retryAfter, message, body, requestContext);
      }

      default:
        if (response.status >= 500) {
          throw new ServerError(message, response.status, body, requestContext);
        }
        throw new OpenPlayError(
          message,
          response.status,
          undefined,
          body,
          requestContext,
        );
    }
  }

  /**
   * Determine if a request should be retried
   */
  private shouldRetry(
    error: unknown,
    method: string,
    attempt: number,
  ): boolean {
    if (attempt >= this.maxRetries) return false;

    // Always retry rate limit errors
    if (error instanceof RateLimitError) return true;

    // Only retry idempotent methods for other errors
    if (!IDEMPOTENT_METHODS.has(method.toUpperCase())) return false;

    // Retry server errors and network errors
    if (error instanceof ServerError) return true;
    if (error instanceof NetworkError) return true;
    if (error instanceof TimeoutError) return true;

    return false;
  }

  /**
   * Get retry delay for an error
   */
  private getRetryDelay(error: unknown, attempt: number): number {
    if (error instanceof RateLimitError) {
      // Use Retry-After header value (in seconds, convert to ms)
      return error.retryAfter * 1000;
    }
    return calculateBackoff(attempt);
  }

  /**
   * Execute an HTTP request with retries
   *
   * Supports both JSON and binary request bodies. Binary data (Blob, Buffer,
   * ArrayBuffer, Uint8Array) is sent directly without JSON serialization.
   */
  async request<T>(
    method: string,
    path: string,
    options: {
      params?: Record<string, unknown>;
      body?: unknown;
      headers?: Record<string, string>;
    } & HttpRequestOptions = {},
  ): Promise<T> {
    const { params, body, headers, timeout, signal, noRetry } = options;
    const url = this.buildUrl(path, params);
    const requestTimeout = timeout ?? this.timeout;

    let lastError: Error | undefined;
    let attempt = 0;

    while (attempt <= this.maxRetries) {
      try {
        // Create abort controller for timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), requestTimeout);

        // Combine with external signal if provided
        const combinedSignal = signal
          ? this.combineSignals(signal, controller.signal)
          : controller.signal;

        // Determine content type and body format based on data type
        const isBinary = isBinaryData(body);
        const contentType = isBinary
          ? (headers?.["Content-Type"] ?? "application/octet-stream")
          : "application/json";

        // Prepare request body
        let requestBody: BodyInit | undefined;
        if (body !== undefined) {
          if (isBinary) {
            requestBody = toFetchBody(body);
          } else {
            requestBody = JSON.stringify(body);
          }
        }

        // Build headers - include Content-Length for binary uploads
        const requestHeaders: Record<string, string> = {
          Authorization: this.authHeader,
          "Content-Type": contentType,
          Accept: "application/json",
          ...headers,
        };

        // Add Content-Length for binary uploads (some servers require it)
        if (isBinary && !requestHeaders["Content-Length"]) {
          requestHeaders["Content-Length"] = String(getBinarySize(body));
        }

        const request = new Request(url, {
          method,
          headers: requestHeaders,
          body: requestBody,
          signal: combinedSignal,
        });

        // Call onRequest hook
        this.onRequest?.(request);

        let response: Response;
        try {
          response = await fetch(request);
        } catch (err) {
          clearTimeout(timeoutId);

          if (err instanceof Error && err.name === "AbortError") {
            if (signal?.aborted) {
              throw new OpenPlayError("Request cancelled", 0, "CANCELLED");
            }
            throw new TimeoutError(
              `Request timed out after ${requestTimeout}ms`,
              { method, url },
            );
          }

          throw new NetworkError(
            err instanceof Error ? err.message : "Network request failed",
            err instanceof Error ? err : undefined,
            { method, url },
          );
        }

        clearTimeout(timeoutId);

        // Call onResponse hook
        this.onResponse?.(response);

        // Handle error responses
        if (!response.ok) {
          await this.handleErrorResponse(response, method, url);
        }

        // Parse successful response
        const responseText = await response.text();
        if (!responseText) {
          return undefined as T;
        }

        try {
          return JSON.parse(responseText) as T;
        } catch {
          // Return raw text if not JSON
          return responseText as T;
        }
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));

        // Check if we should retry
        if (noRetry || !this.shouldRetry(error, method, attempt)) {
          throw error;
        }

        // Wait before retrying
        const delay = this.getRetryDelay(error, attempt);
        await sleep(delay);
        attempt++;
      }
    }

    throw lastError ?? new Error("Request failed after retries");
  }

  /**
   * Combine multiple AbortSignals
   */
  private combineSignals(...signals: AbortSignal[]): AbortSignal {
    const controller = new AbortController();

    for (const signal of signals) {
      if (signal.aborted) {
        controller.abort();
        break;
      }
      signal.addEventListener("abort", () => controller.abort(), {
        once: true,
      });
    }

    return controller.signal;
  }

  // Convenience methods

  async get<T>(
    path: string,
    params?: Record<string, unknown>,
    options?: HttpRequestOptions,
  ): Promise<T> {
    return this.request<T>("GET", path, { params, ...options });
  }

  async post<T>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ): Promise<T> {
    return this.request<T>("POST", path, { body, ...options });
  }

  async put<T>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ): Promise<T> {
    return this.request<T>("PUT", path, { body, ...options });
  }

  async delete<T>(path: string, options?: HttpRequestOptions): Promise<T> {
    return this.request<T>("DELETE", path, options);
  }
}
