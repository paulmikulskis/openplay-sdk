/**
 * Art Resources service for OpenPlay Music API
 */

import type {
  ArtResource,
  ArtResourceSearchParams,
  ArtResourceSearchResponse,
  PresignedUrlResponse,
  RequestOptions,
  UpdateArtResourceInput,
} from "../../types";
import type { HttpClient } from "../http";
import type { UploadOptions } from "../uploads";
import { createPaginatedIterator } from "../pagination";
import { getPresignedUrl, uploadToPresignedUrl } from "../uploads";

/**
 * Service for managing art resources
 */
export class ArtResourcesService {
  private readonly basePath = "/connect/v2/resources";

  constructor(private readonly http: HttpClient) {}

  /**
   * Search art resources with pagination
   *
   * GET /connect/v2/resources/
   */
  async search(
    params?: ArtResourceSearchParams,
    options?: RequestOptions,
  ): Promise<ArtResourceSearchResponse> {
    return this.http.get<ArtResourceSearchResponse>(
      `${this.basePath}/`,
      this.buildSearchParams(params),
      options,
    );
  }

  /**
   * Search all art resources with auto-pagination
   */
  searchAll(params?: Omit<ArtResourceSearchParams, "page">) {
    return createPaginatedIterator((page) => this.search({ ...params, page }));
  }

  /**
   * Get an art resource by ID
   *
   * GET /connect/v2/resources/{id}/
   */
  async get(id: number, options?: RequestOptions): Promise<ArtResource> {
    return this.http.get<ArtResource>(
      `${this.basePath}/${id}/`,
      undefined,
      options,
    );
  }

  /**
   * Update an art resource
   *
   * PUT /connect/v2/resources/{id}/
   */
  async update(
    id: number,
    data: UpdateArtResourceInput,
    options?: RequestOptions,
  ): Promise<ArtResource> {
    return this.http.put<ArtResource>(`${this.basePath}/${id}/`, data, options);
  }

  /**
   * Get a presigned URL for uploading art resource file (client-side)
   *
   * GET /connect/v2/resources/{id}/presigned_url/
   */
  async getUploadUrl(
    id: number,
    _options?: RequestOptions,
  ): Promise<PresignedUrlResponse> {
    return getPresignedUrl(this.http, `${this.basePath}/${id}/presigned_url/`);
  }

  /**
   * Upload art resource file using presigned URL
   *
   * @example
   * ```typescript
   * // Upload a file to an existing art resource
   * const file = formData.get('file') as File
   * await client.artResources.uploadFile(resourceId, file, file.name, {
   *   onProgress: (loaded, total) => {
   *     console.log(`Upload: ${(loaded/total*100).toFixed(0)}%`)
   *   }
   * })
   * ```
   */
  async uploadFile(
    id: number,
    data: Blob | Buffer | ArrayBuffer | Uint8Array,
    filename: string,
    options?: UploadOptions,
  ): Promise<void> {
    const presigned = await this.getUploadUrl(id);
    await uploadToPresignedUrl(presigned.url, data, filename, options);
  }

  private buildSearchParams(
    params?: ArtResourceSearchParams,
  ): Record<string, unknown> | undefined {
    if (!params) return undefined;

    const result: Record<string, unknown> = {};

    if (params.q) result.q = params.q;
    if (params.page) result.page = params.page;
    if (params.title) result["filters[title]"] = params.title;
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
