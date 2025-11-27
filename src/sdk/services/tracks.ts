/**
 * Tracks service for OpenPlay Music API
 */

import type {
  BulkJobResult,
  BulkJobStatus,
  CreateTrackInput,
  PresignedUrlResponse,
  RequestOptions,
  Track,
  TrackSearchParams,
  TrackSearchResponse,
  UpdateTrackInput,
} from "../../types";
import type { HttpClient } from "../http";
import type { UploadOptions } from "../uploads";
import { createPaginatedIterator } from "../pagination";
import { getPresignedUrl, uploadToPresignedUrl } from "../uploads";

/** Options for getting a track */
export interface GetTrackOptions extends RequestOptions {
  /** Include file download URLs in response */
  includeFiles?: boolean;
}

/**
 * Service for managing tracks
 */
export class TracksService {
  private readonly basePath = "/connect/v2/tracks";

  constructor(private readonly http: HttpClient) {}

  /**
   * Search tracks with pagination
   *
   * GET /connect/v2/tracks/
   */
  async search(
    params?: TrackSearchParams,
    options?: RequestOptions,
  ): Promise<TrackSearchResponse> {
    return this.http.get<TrackSearchResponse>(
      `${this.basePath}/`,
      this.buildSearchParams(params),
      options,
    );
  }

  /**
   * Search all tracks with auto-pagination
   */
  searchAll(params?: Omit<TrackSearchParams, "page">) {
    return createPaginatedIterator((page) => this.search({ ...params, page }));
  }

  /**
   * Create a new track
   *
   * POST /connect/v2/tracks/
   *
   * Note: ISRC is a protected key - concurrent creates with the same ISRC
   * will return 409 Conflict.
   */
  async create(
    data: CreateTrackInput,
    options?: RequestOptions,
  ): Promise<Track> {
    return this.http.post<Track>(`${this.basePath}/`, data, options);
  }

  /**
   * Get a single track by ID
   *
   * GET /connect/v2/tracks/{id}/
   */
  async get(id: number, options?: GetTrackOptions): Promise<Track> {
    const params = options?.includeFiles
      ? { include_files: "true" }
      : undefined;
    return this.http.get<Track>(`${this.basePath}/${id}/`, params, options);
  }

  /**
   * Update an existing track
   *
   * PUT /connect/v2/tracks/{id}/
   */
  async update(
    id: number,
    data: UpdateTrackInput,
    options?: RequestOptions,
  ): Promise<Track> {
    return this.http.put<Track>(`${this.basePath}/${id}/`, data, options);
  }

  /**
   * Get a presigned URL for uploading track audio (client-side)
   *
   * GET /connect/{id}/presigned_url/
   *
   * Use this for browser-based uploads.
   */
  async getUploadUrl(
    id: number,
    options?: RequestOptions,
  ): Promise<PresignedUrlResponse> {
    return getPresignedUrl(this.http, `/connect/${id}/presigned_url/`);
  }

  /**
   * Upload track audio file using presigned URL
   *
   * @example
   * ```typescript
   * // Get the track audio file (e.g., from form input)
   * const audioFile = formData.get('audio') as File
   *
   * // Upload with progress tracking
   * await client.tracks.uploadAudio(trackId, audioFile, audioFile.name, {
   *   onProgress: (loaded, total) => {
   *     console.log(`Upload progress: ${(loaded/total*100).toFixed(0)}%`)
   *   }
   * })
   * ```
   */
  async uploadAudio(
    id: number,
    data: Blob | Buffer | ArrayBuffer | Uint8Array,
    filename: string,
    options?: UploadOptions,
  ): Promise<void> {
    const presigned = await this.getUploadUrl(id);
    await uploadToPresignedUrl(presigned.url, data, filename, options);
  }

  /**
   * Submit a bulk job to get all tracks
   *
   * POST /connect/v2/tracks/bulk/
   */
  async submitBulkJob(options?: RequestOptions): Promise<BulkJobStatus> {
    return this.http.post<BulkJobStatus>(
      `${this.basePath}/bulk/`,
      undefined,
      options,
    );
  }

  /**
   * Get the status of a bulk job
   *
   * GET /connect/v2/tracks/bulk/
   */
  async getBulkJobStatus(
    options?: RequestOptions,
  ): Promise<BulkJobResult<Track>> {
    return this.http.get<BulkJobResult<Track>>(
      `${this.basePath}/bulk/`,
      undefined,
      options,
    );
  }

  private buildSearchParams(
    params?: TrackSearchParams,
  ): Record<string, unknown> | undefined {
    if (!params) return undefined;

    const result: Record<string, unknown> = {};

    if (params.q) result.q = params.q;
    if (params.page) result.page = params.page;
    if (params.title) result["filters[title]"] = params.title;
    if (params.isrc) result["filters[isrc]"] = params.isrc;
    if (params.deleted) result["filters[deleted]"] = params.deleted;
    if (params.work_id?.length) result["filters[work_id][]"] = params.work_id;
    if (params.artist_id?.length)
      result["filters[artist_id][]"] = params.artist_id;
    if (params.keywords?.length)
      result["filters[keywords][]"] = params.keywords;

    if (params.created_at) {
      if (params.created_at.from) {
        result["filters[created_at][from]"] = params.created_at.from;
      }
      if (params.created_at.to) {
        result["filters[created_at][to]"] = params.created_at.to;
      }
    }

    return Object.keys(result).length > 0 ? result : undefined;
  }
}
