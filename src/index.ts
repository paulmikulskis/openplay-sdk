/**
 * openplay-sdk
 *
 * Type-safe SDK for the OpenPlay Music API
 *
 * @example
 * ```typescript
 * import { createClient } from 'openplay-sdk'
 *
 * const client = createClient({
 *   apiKeyId: process.env.OPENPLAY_API_KEY_ID!,
 *   apiSecretKey: process.env.OPENPLAY_API_SECRET_KEY!,
 * })
 *
 * // Search releases
 * const releases = await client.releases.search({ q: 'album name' })
 *
 * // Auto-paginate through all artists
 * for await (const artist of client.artists.searchAll()) {
 *   console.log(artist.name)
 * }
 * ```
 *
 * @packageDocumentation
 */

// Re-export SDK client as main entry point
export {
  createClient,
  createClientFromEnv,
  type OpenPlayClient,
  type OpenPlayClientConfig,
} from "./sdk";

// Re-export all types
export * from "./types";

// Re-export SDK utilities (errors, pagination, etc.)
export {
  // Errors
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
  // Pagination
  collectAll,
  createPaginatedIterator,
  paginate,
  type PaginateOptions,
  // Bulk jobs
  pollUntilComplete,
  submitAndWait,
  BulkJobTimeoutError,
  BulkJobFailedError,
  type BulkJobOptions,
  // Uploads
  getPresignedUrl,
  uploadToPresignedUrl,
  type UploadOptions,
  // HTTP
  HttpClient,
  type HttpClientConfig,
  type HttpRequestOptions,
} from "./sdk";
