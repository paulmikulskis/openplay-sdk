/**
 * Labels service for OpenPlay Music API
 */

import type {
  CreateLabelInput,
  Label,
  LabelSearchParams,
  LabelSearchResponse,
  RequestOptions,
  UpdateLabelInput,
} from "../../types";
import type { HttpClient } from "../http";
import { createPaginatedIterator } from "../pagination";

/**
 * Service for managing labels
 */
export class LabelsService {
  private readonly basePath = "/connect/v2/labels";

  constructor(private readonly http: HttpClient) {}

  /**
   * Search labels with pagination
   *
   * GET /connect/v2/labels/
   */
  async search(
    params?: LabelSearchParams,
    options?: RequestOptions,
  ): Promise<LabelSearchResponse> {
    return this.http.get<LabelSearchResponse>(
      `${this.basePath}/`,
      this.buildSearchParams(params),
      options,
    );
  }

  /**
   * Search all labels with auto-pagination
   */
  searchAll(params?: Omit<LabelSearchParams, "page">) {
    return createPaginatedIterator((page) => this.search({ ...params, page }));
  }

  /**
   * Create a new label
   *
   * POST /connect/v2/labels/
   *
   * Note: Label name is a protected key - concurrent creates with the same
   * name will return 409 Conflict.
   */
  async create(
    data: CreateLabelInput,
    options?: RequestOptions,
  ): Promise<Label> {
    return this.http.post<Label>(`${this.basePath}/`, data, options);
  }

  /**
   * Get a single label by ID
   *
   * GET /connect/v2/labels/{id}/
   */
  async get(id: number, options?: RequestOptions): Promise<Label> {
    return this.http.get<Label>(`${this.basePath}/${id}/`, undefined, options);
  }

  /**
   * Update an existing label
   *
   * PUT /connect/v2/labels/{id}/
   */
  async update(
    id: number,
    data: UpdateLabelInput,
    options?: RequestOptions,
  ): Promise<Label> {
    return this.http.put<Label>(`${this.basePath}/${id}/`, data, options);
  }

  private buildSearchParams(
    params?: LabelSearchParams,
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
