/**
 * Artists service for OpenPlay Music API
 */

import type {
  Artist,
  ArtistSearchParams,
  ArtistSearchResponse,
  BulkJobResult,
  BulkJobStatus,
  CreateArtistInput,
  RequestOptions,
  UpdateArtistInput,
} from "../../types";
import type { HttpClient } from "../http";
import { createPaginatedIterator } from "../pagination";

/**
 * Service for managing artists
 */
export class ArtistsService {
  private readonly basePath = "/connect/v2/artists";

  constructor(private readonly http: HttpClient) {}

  /**
   * Search artists with pagination
   *
   * GET /connect/v2/artists/
   */
  async search(
    params?: ArtistSearchParams,
    options?: RequestOptions,
  ): Promise<ArtistSearchResponse> {
    return this.http.get<ArtistSearchResponse>(
      `${this.basePath}/`,
      this.buildSearchParams(params),
      options,
    );
  }

  /**
   * Search all artists with auto-pagination
   */
  searchAll(params?: Omit<ArtistSearchParams, "page">) {
    return createPaginatedIterator((page) => this.search({ ...params, page }));
  }

  /**
   * Create a new artist
   *
   * POST /connect/v2/artists/
   *
   * Note: Artist name is a protected key - concurrent creates with the same
   * name will return 409 Conflict.
   */
  async create(
    data: CreateArtistInput,
    options?: RequestOptions,
  ): Promise<Artist> {
    return this.http.post<Artist>(`${this.basePath}/`, data, options);
  }

  /**
   * Get a single artist by ID
   *
   * GET /connect/v2/artists/{id}/
   */
  async get(id: number, options?: RequestOptions): Promise<Artist> {
    return this.http.get<Artist>(`${this.basePath}/${id}/`, undefined, options);
  }

  /**
   * Update an existing artist
   *
   * PUT /connect/v2/artists/{id}/
   */
  async update(
    id: number,
    data: UpdateArtistInput,
    options?: RequestOptions,
  ): Promise<Artist> {
    return this.http.put<Artist>(`${this.basePath}/${id}/`, data, options);
  }

  /**
   * Submit a bulk job to get all artists
   *
   * POST /connect/v2/artists/bulk/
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
   * GET /connect/v2/artists/bulk/
   */
  async getBulkJobStatus(
    options?: RequestOptions,
  ): Promise<BulkJobResult<Artist>> {
    return this.http.get<BulkJobResult<Artist>>(
      `${this.basePath}/bulk/`,
      undefined,
      options,
    );
  }

  private buildSearchParams(
    params?: ArtistSearchParams,
  ): Record<string, unknown> | undefined {
    if (!params) return undefined;

    const result: Record<string, unknown> = {};

    if (params.q) result.q = params.q;
    if (params.page) result.page = params.page;
    if (params.name) result["filters[name]"] = params.name;
    if (params.deleted) result["filters[deleted]"] = params.deleted;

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
