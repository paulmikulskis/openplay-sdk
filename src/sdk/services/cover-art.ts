/**
 * Cover Art service for OpenPlay Music API
 */

import type {
  CoverArt,
  CreateCoverArtInput,
  PresignedUrlResponse,
  RequestOptions,
  UpdateCoverArtInput,
} from "../../types";
import type { HttpClient } from "../http";
import type { UploadOptions } from "../uploads";
import { getPresignedUrl, uploadToPresignedUrl } from "../uploads";

/**
 * Service for managing cover art
 */
export class CoverArtService {
  private readonly basePath = "/connect/v2/cover_art";

  constructor(private readonly http: HttpClient) {}

  /**
   * Create new cover art metadata
   *
   * POST /connect/v2/cover_art/
   *
   * After creating, use uploadImage() to upload the actual image file.
   */
  async create(
    data: CreateCoverArtInput,
    options?: RequestOptions,
  ): Promise<CoverArt> {
    return this.http.post<CoverArt>(`${this.basePath}/`, data, options);
  }

  /**
   * Get cover art by ID
   *
   * GET /connect/v2/cover_art/{id}/
   */
  async get(id: number, options?: RequestOptions): Promise<CoverArt> {
    return this.http.get<CoverArt>(
      `${this.basePath}/${id}/`,
      undefined,
      options,
    );
  }

  /**
   * Update cover art metadata
   *
   * PUT /connect/v2/cover_art/{id}/
   */
  async update(
    id: number,
    data: UpdateCoverArtInput,
    options?: RequestOptions,
  ): Promise<CoverArt> {
    return this.http.put<CoverArt>(`${this.basePath}/${id}/`, data, options);
  }

  /**
   * Get a presigned URL for uploading cover art (client-side)
   *
   * GET /connect/v2/cover_art/{id}/presigned_url/
   */
  async getUploadUrl(
    id: number,
    _options?: RequestOptions,
  ): Promise<PresignedUrlResponse> {
    return getPresignedUrl(this.http, `${this.basePath}/${id}/presigned_url/`);
  }

  /**
   * Upload cover art image file using presigned URL
   *
   * @example
   * ```typescript
   * // Create cover art record first
   * const coverArt = await client.coverArt.create({ release_id: releaseId })
   *
   * // Then upload the image
   * const imageFile = formData.get('image') as File
   * await client.coverArt.uploadImage(coverArt.id, imageFile, imageFile.name, {
   *   onProgress: (loaded, total) => {
   *     console.log(`Upload: ${(loaded/total*100).toFixed(0)}%`)
   *   }
   * })
   * ```
   */
  async uploadImage(
    id: number,
    data: Blob | Buffer | ArrayBuffer | Uint8Array,
    filename: string,
    options?: UploadOptions,
  ): Promise<void> {
    const presigned = await this.getUploadUrl(id);
    await uploadToPresignedUrl(presigned.url, data, filename, options);
  }

  /**
   * Create cover art and upload image in one operation
   *
   * @example
   * ```typescript
   * const coverArt = await client.coverArt.createAndUpload(
   *   { release_id: releaseId },
   *   imageFile,
   *   imageFile.name
   * )
   * ```
   */
  async createAndUpload(
    data: CreateCoverArtInput,
    imageData: Blob | Buffer | ArrayBuffer | Uint8Array,
    filename: string,
    options?: UploadOptions,
  ): Promise<CoverArt> {
    const coverArt = await this.create(data);
    await this.uploadImage(coverArt.id, imageData, filename, options);
    // Re-fetch to get updated file information
    return this.get(coverArt.id);
  }
}
