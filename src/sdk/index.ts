/**
 * OpenPlay SDK
 *
 * Type-safe client for the OpenPlay Music API
 */

// Client factory
export { createClient, createClientFromEnv } from "./client";
export type { OpenPlayClient, OpenPlayClientConfig } from "./client";

// HTTP layer
export { DEFAULT_BASE_URL, HttpClient, STAGING_BASE_URL } from "./http";
export type { BinaryData, HttpClientConfig, HttpRequestOptions } from "./http";

// Errors
export {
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

// Pagination utilities
export { collectAll, createPaginatedIterator, paginate } from "./pagination";
export type { PaginateOptions } from "./pagination";

// Bulk job utilities
export {
  pollUntilComplete,
  submitAndWait,
  BulkJobTimeoutError,
  BulkJobFailedError,
} from "./bulk";
export type { BulkJobOptions } from "./bulk";

// Upload utilities
export {
  detectMimeType,
  getPresignedUrl,
  uploadDirect,
  uploadToPresignedUrl,
  uploadWithPresignedUrl,
} from "./uploads";
export type { UploadOptions } from "./uploads";

// Services (for advanced usage)
export {
  ArtistsService,
  ArtResourcesService,
  CoverArtService,
  LabelsService,
  ProjectsService,
  PublishersService,
  ReleasesService,
  TracksService,
  WorksService,
} from "./services";
