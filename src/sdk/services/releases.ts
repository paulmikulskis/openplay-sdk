/**
 * Releases service for OpenPlay Music API
 */

import type {
  BulkJobResult,
  BulkJobStatus,
  CreateReleaseInput,
  DistributionResult,
  Release,
  ReleaseSearchParams,
  ReleaseSearchResponse,
  ReleaseValidationResult,
  RequestOptions,
  UpdateReleaseInput,
} from "../../types";
import type { HttpClient } from "../http";
import { createPaginatedIterator } from "../pagination";

/** Options for getting a release */
export interface GetReleaseOptions extends RequestOptions {
  /** Include file download URLs in response */
  includeFiles?: boolean;
}

/**
 * Service for managing releases
 */
export class ReleasesService {
  private readonly basePath = "/connect/v2/releases";

  constructor(private readonly http: HttpClient) {}

  /**
   * Search releases with pagination
   *
   * GET /connect/v2/releases/
   *
   * @example
   * ```typescript
   * const response = await client.releases.search({ q: 'album' })
   * console.log(`Found ${response.total_results} releases`)
   * ```
   */
  async search(
    params?: ReleaseSearchParams,
    options?: RequestOptions,
  ): Promise<ReleaseSearchResponse> {
    return this.http.get<ReleaseSearchResponse>(
      `${this.basePath}/`,
      this.buildSearchParams(params),
      options,
    );
  }

  /**
   * Search all releases with auto-pagination
   *
   * @example
   * ```typescript
   * for await (const release of client.releases.searchAll({ q: 'album' })) {
   *   console.log(release.title)
   * }
   * ```
   */
  searchAll(params?: Omit<ReleaseSearchParams, "page">) {
    return createPaginatedIterator((page) => this.search({ ...params, page }));
  }

  /**
   * Create a new release
   *
   * POST /connect/v2/releases/
   *
   * The schema supports creating a full release with nested tracks, works,
   * and contributions in a single request.
   *
   * @example
   * ```typescript
   * const release = await client.releases.create({
   *   title: 'My Album',
   *   configuration: 'Digital Album',
   *   label: 'My Label',
   *   discs: [{
   *     disc_number: 1,
   *     disc_tracks: [{
   *       position: 1,
   *       track: { title: 'Track 1', isrc: 'USRC12345678' }
   *     }]
   *   }]
   * })
   * ```
   */
  async create(
    data: CreateReleaseInput,
    options?: RequestOptions,
  ): Promise<Release> {
    return this.http.post<Release>(`${this.basePath}/`, data, options);
  }

  /**
   * Get a single release by ID
   *
   * GET /connect/v2/releases/{id}/
   *
   * @example
   * ```typescript
   * const release = await client.releases.get(12345)
   * const releaseWithFiles = await client.releases.get(12345, { includeFiles: true })
   * ```
   */
  async get(id: number, options?: GetReleaseOptions): Promise<Release> {
    const params = options?.includeFiles
      ? { include_files: "true" }
      : undefined;
    return this.http.get<Release>(`${this.basePath}/${id}/`, params, options);
  }

  /**
   * Update an existing release
   *
   * PUT /connect/v2/releases/{id}/
   *
   * @example
   * ```typescript
   * const updated = await client.releases.update(12345, {
   *   title: 'Updated Album Title'
   * })
   * ```
   */
  async update(
    id: number,
    data: UpdateReleaseInput,
    options?: RequestOptions,
  ): Promise<Release> {
    return this.http.put<Release>(`${this.basePath}/${id}/`, data, options);
  }

  /**
   * Get validation errors for a release
   *
   * GET /connect/v2/releases/{id}/validate/
   *
   * Returns any validation errors that would prevent distribution.
   *
   * @example
   * ```typescript
   * const errors = await client.releases.getValidationErrors(12345)
   * if (errors.errors.length > 0) {
   *   console.log('Release has validation errors:', errors.errors)
   * }
   * ```
   */
  async getValidationErrors(
    id: number,
    options?: RequestOptions,
  ): Promise<ReleaseValidationResult> {
    return this.http.get<ReleaseValidationResult>(
      `${this.basePath}/${id}/validate/`,
      undefined,
      options,
    );
  }

  /**
   * Validate a release for distribution
   *
   * PUT /connect/v2/releases/{id}/validate/
   *
   * Triggers validation and returns the result.
   *
   * @example
   * ```typescript
   * const result = await client.releases.validate(12345)
   * if (result.valid) {
   *   console.log('Release is ready for distribution')
   * }
   * ```
   */
  async validate(
    id: number,
    options?: RequestOptions,
  ): Promise<ReleaseValidationResult> {
    return this.http.put<ReleaseValidationResult>(
      `${this.basePath}/${id}/validate/`,
      undefined,
      options,
    );
  }

  /**
   * Submit a release for distribution
   *
   * PUT /connect/v2/releases/{id}/distribute/
   *
   * The release must pass validation before it can be distributed.
   *
   * @example
   * ```typescript
   * // First validate
   * const validation = await client.releases.validate(12345)
   * if (!validation.valid) {
   *   throw new Error('Release has validation errors')
   * }
   *
   * // Then distribute
   * const result = await client.releases.distribute(12345)
   * console.log('Distribution job started:', result.job_id)
   * ```
   */
  async distribute(
    id: number,
    options?: RequestOptions,
  ): Promise<DistributionResult> {
    return this.http.put<DistributionResult>(
      `${this.basePath}/${id}/distribute/`,
      undefined,
      options,
    );
  }

  /**
   * Submit a bulk job to get all releases
   *
   * POST /connect/v2/releases/bulk/
   *
   * @example
   * ```typescript
   * const status = await client.releases.submitBulkJob()
   * console.log('Bulk job started:', status.job_id)
   * ```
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
   * GET /connect/v2/releases/bulk/
   *
   * @example
   * ```typescript
   * const result = await client.releases.getBulkJobStatus()
   * if (result.status === 'completed') {
   *   console.log('Got all releases:', result.results?.length)
   * }
   * ```
   */
  async getBulkJobStatus(
    options?: RequestOptions,
  ): Promise<BulkJobResult<Release>> {
    return this.http.get<BulkJobResult<Release>>(
      `${this.basePath}/bulk/`,
      undefined,
      options,
    );
  }

  /**
   * Build search params object for API request
   */
  private buildSearchParams(
    params?: ReleaseSearchParams,
  ): Record<string, unknown> | undefined {
    if (!params) return undefined;

    const result: Record<string, unknown> = {};

    if (params.q) result.q = params.q;
    if (params.page) result.page = params.page;
    if (params.title) result["filters[title]"] = params.title;
    if (params.upc) result["filters[upc]"] = params.upc;
    if (params.project_number)
      result["filters[project_number]"] = params.project_number;
    if (params.deleted) result["filters[deleted]"] = params.deleted;
    if (params.label?.length) result["filters[label][]"] = params.label;
    if (params.keywords?.length)
      result["filters[keywords][]"] = params.keywords;
    if (params.track_id?.length)
      result["filters[track_id][]"] = params.track_id;
    if (params.work_id?.length) result["filters[work_id][]"] = params.work_id;
    if (params.resource_id?.length)
      result["filters[resource_id][]"] = params.resource_id;
    if (params.artist_id?.length)
      result["filters[artist_id][]"] = params.artist_id;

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
