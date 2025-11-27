/**
 * Works service for OpenPlay Music API
 */

import type {
  BulkJobResult,
  BulkJobStatus,
  CreateWorkInput,
  RequestOptions,
  UpdateWorkInput,
  Work,
  WorkSearchParams,
  WorkSearchResponse,
} from "../../types";
import type { HttpClient } from "../http";
import { createPaginatedIterator } from "../pagination";

/**
 * Service for managing works (compositions)
 */
export class WorksService {
  private readonly basePath = "/connect/v2/works";

  constructor(private readonly http: HttpClient) {}

  /**
   * Search works with pagination
   *
   * GET /connect/v2/works/
   */
  async search(
    params?: WorkSearchParams,
    options?: RequestOptions,
  ): Promise<WorkSearchResponse> {
    return this.http.get<WorkSearchResponse>(
      `${this.basePath}/`,
      this.buildSearchParams(params),
      options,
    );
  }

  /**
   * Search all works with auto-pagination
   */
  searchAll(params?: Omit<WorkSearchParams, "page">) {
    return createPaginatedIterator((page) => this.search({ ...params, page }));
  }

  /**
   * Create a new work
   *
   * POST /connect/v2/works/
   */
  async create(data: CreateWorkInput, options?: RequestOptions): Promise<Work> {
    return this.http.post<Work>(`${this.basePath}/`, data, options);
  }

  /**
   * Get a single work by ID
   *
   * GET /connect/v2/works/{id}/
   */
  async get(id: number, options?: RequestOptions): Promise<Work> {
    return this.http.get<Work>(`${this.basePath}/${id}/`, undefined, options);
  }

  /**
   * Update an existing work
   *
   * PUT /connect/v2/works/{id}/
   */
  async update(
    id: number,
    data: UpdateWorkInput,
    options?: RequestOptions,
  ): Promise<Work> {
    return this.http.put<Work>(`${this.basePath}/${id}/`, data, options);
  }

  /**
   * Submit a bulk job to get all works
   *
   * POST /connect/v2/works/bulk/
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
   * GET /connect/v2/works/bulk/
   */
  async getBulkJobStatus(
    options?: RequestOptions,
  ): Promise<BulkJobResult<Work>> {
    return this.http.get<BulkJobResult<Work>>(
      `${this.basePath}/bulk/`,
      undefined,
      options,
    );
  }

  private buildSearchParams(
    params?: WorkSearchParams,
  ): Record<string, unknown> | undefined {
    if (!params) return undefined;

    const result: Record<string, unknown> = {};

    if (params.q) result.q = params.q;
    if (params.page) result.page = params.page;
    if (params.title) result["filters[title]"] = params.title;
    if (params.iswc) result["filters[iswc]"] = params.iswc;
    if (params.deleted) result["filters[deleted]"] = params.deleted;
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
