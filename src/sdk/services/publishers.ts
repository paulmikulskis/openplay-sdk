/**
 * Publishers service for OpenPlay Music API
 */

import type {
  BulkJobResult,
  BulkJobStatus,
  CreatePublisherInput,
  Publisher,
  PublisherSearchParams,
  PublisherSearchResponse,
  RequestOptions,
  UpdatePublisherInput,
} from "../../types";
import type { HttpClient } from "../http";
import { createPaginatedIterator } from "../pagination";

/**
 * Service for managing publishers
 */
export class PublishersService {
  private readonly basePath = "/connect/v2/publishers";

  constructor(private readonly http: HttpClient) {}

  /**
   * Search publishers with pagination
   *
   * GET /connect/v2/publishers/
   */
  async search(
    params?: PublisherSearchParams,
    options?: RequestOptions,
  ): Promise<PublisherSearchResponse> {
    return this.http.get<PublisherSearchResponse>(
      `${this.basePath}/`,
      this.buildSearchParams(params),
      options,
    );
  }

  /**
   * Search all publishers with auto-pagination
   */
  searchAll(params?: Omit<PublisherSearchParams, "page">) {
    return createPaginatedIterator((page) => this.search({ ...params, page }));
  }

  /**
   * Create a new publisher
   *
   * POST /connect/v2/publishers/
   *
   * Note: Publisher name is a protected key - concurrent creates with the
   * same name will return 409 Conflict.
   */
  async create(
    data: CreatePublisherInput,
    options?: RequestOptions,
  ): Promise<Publisher> {
    return this.http.post<Publisher>(`${this.basePath}/`, data, options);
  }

  /**
   * Get a single publisher by ID
   *
   * GET /connect/v2/publishers/{id}/
   */
  async get(id: number, options?: RequestOptions): Promise<Publisher> {
    return this.http.get<Publisher>(
      `${this.basePath}/${id}/`,
      undefined,
      options,
    );
  }

  /**
   * Update an existing publisher
   *
   * PUT /connect/v2/publishers/{id}/
   */
  async update(
    id: number,
    data: UpdatePublisherInput,
    options?: RequestOptions,
  ): Promise<Publisher> {
    return this.http.put<Publisher>(`${this.basePath}/${id}/`, data, options);
  }

  /**
   * Submit a bulk job to get all publishers
   *
   * POST /connect/v2/publishers/bulk/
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
   * GET /connect/v2/publishers/bulk/
   */
  async getBulkJobStatus(
    options?: RequestOptions,
  ): Promise<BulkJobResult<Publisher>> {
    return this.http.get<BulkJobResult<Publisher>>(
      `${this.basePath}/bulk/`,
      undefined,
      options,
    );
  }

  private buildSearchParams(
    params?: PublisherSearchParams,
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
