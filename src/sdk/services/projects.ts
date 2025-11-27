/**
 * Projects service for OpenPlay Music API
 */

import type {
  BulkJobResult,
  BulkJobStatus,
  CreateProjectInput,
  Project,
  ProjectSearchParams,
  ProjectSearchResponse,
  RequestOptions,
  UpdateProjectInput,
} from "../../types";
import type { HttpClient } from "../http";
import { createPaginatedIterator } from "../pagination";

/**
 * Service for managing projects
 */
export class ProjectsService {
  private readonly basePath = "/connect/v2/projects";

  constructor(private readonly http: HttpClient) {}

  /**
   * Search projects with pagination
   *
   * GET /connect/v2/projects/
   */
  async search(
    params?: ProjectSearchParams,
    options?: RequestOptions,
  ): Promise<ProjectSearchResponse> {
    return this.http.get<ProjectSearchResponse>(
      `${this.basePath}/`,
      this.buildSearchParams(params),
      options,
    );
  }

  /**
   * Search all projects with auto-pagination
   */
  searchAll(params?: Omit<ProjectSearchParams, "page">) {
    return createPaginatedIterator((page) => this.search({ ...params, page }));
  }

  /**
   * Create a new project
   *
   * POST /connect/v2/projects/
   *
   * Note: Project number is a protected key - concurrent creates with the same
   * project_number will return 409 Conflict.
   */
  async create(
    data: CreateProjectInput,
    options?: RequestOptions,
  ): Promise<Project> {
    return this.http.post<Project>(`${this.basePath}/`, data, options);
  }

  /**
   * Get a single project by ID
   *
   * GET /connect/v2/projects/{id}/
   */
  async get(id: number, options?: RequestOptions): Promise<Project> {
    return this.http.get<Project>(
      `${this.basePath}/${id}/`,
      undefined,
      options,
    );
  }

  /**
   * Update an existing project
   *
   * PUT /connect/v2/projects/{id}/
   */
  async update(
    id: number,
    data: UpdateProjectInput,
    options?: RequestOptions,
  ): Promise<Project> {
    return this.http.put<Project>(`${this.basePath}/${id}/`, data, options);
  }

  /**
   * Submit a bulk job to get all projects
   *
   * POST /connect/v2/projects/bulk/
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
   * GET /connect/v2/projects/bulk/
   */
  async getBulkJobStatus(
    options?: RequestOptions,
  ): Promise<BulkJobResult<Project>> {
    return this.http.get<BulkJobResult<Project>>(
      `${this.basePath}/bulk/`,
      undefined,
      options,
    );
  }

  private buildSearchParams(
    params?: ProjectSearchParams,
  ): Record<string, unknown> | undefined {
    if (!params) return undefined;

    const result: Record<string, unknown> = {};

    if (params.q) result.q = params.q;
    if (params.page) result.page = params.page;
    if (params.project_number)
      result["filters[project_number]"] = params.project_number;
    if (params.deleted) result["filters[deleted]"] = params.deleted;

    if (params.artist_id && params.artist_id.length > 0) {
      result["filters[artist_id]"] = params.artist_id.join(",");
    }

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
