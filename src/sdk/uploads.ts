/**
 * Upload helpers for OpenPlay Music API
 * Supports both server-side direct uploads and client-side presigned URL uploads
 */

import type { PresignedUrlResponse } from "../types";
import type { BinaryData, HttpClient } from "./http";

/** Options for file uploads */
export interface UploadOptions {
  /** Content-Type header (will be auto-detected if not provided) */
  contentType?: string;
  /** Progress callback (loaded bytes, total bytes) */
  onProgress?: (loaded: number, total: number) => void;
  /** AbortSignal for cancellation */
  signal?: AbortSignal;
}

/** Supported file types and their MIME types */
const FILE_TYPES: Record<string, string> = {
  // Audio
  wav: "audio/wav",
  mp3: "audio/mpeg",
  flac: "audio/flac",
  aiff: "audio/aiff",
  aif: "audio/aiff",
  m4a: "audio/mp4",
  ogg: "audio/ogg",
  // Images
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  tiff: "image/tiff",
  tif: "image/tiff",
  // Documents
  pdf: "application/pdf",
};

/**
 * Detect MIME type from filename extension
 */
export function detectMimeType(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase();
  return ext && FILE_TYPES[ext] ? FILE_TYPES[ext] : "application/octet-stream";
}

/**
 * Get file size from data
 */
function getDataSize(data: Blob | Buffer | ArrayBuffer | Uint8Array): number {
  if (data instanceof Blob) {
    return data.size;
  }
  if (data instanceof ArrayBuffer) {
    return data.byteLength;
  }
  // Uint8Array and Buffer both have byteLength
  if ("byteLength" in data && typeof data.byteLength === "number") {
    return data.byteLength;
  }
  return 0;
}

/**
 * Convert data to ArrayBuffer for upload
 */
function toArrayBuffer(
  data: Blob | Buffer | ArrayBuffer | Uint8Array,
): ArrayBuffer {
  if (data instanceof ArrayBuffer) {
    return data;
  }
  // Uint8Array and Buffer - extract the underlying ArrayBuffer slice
  if (ArrayBuffer.isView(data)) {
    // Create a new ArrayBuffer with just the relevant portion
    // Use slice on the view itself to handle SharedArrayBuffer case
    const slice = data.buffer.slice(
      data.byteOffset,
      data.byteOffset + data.byteLength,
    );
    // slice() always returns ArrayBuffer (not SharedArrayBuffer)
    return slice as ArrayBuffer;
  }
  throw new Error(
    "Unsupported data type for upload - Blob must be converted separately",
  );
}

/**
 * Convert data to body suitable for fetch
 */
function toFetchBody(data: Blob | Buffer | ArrayBuffer | Uint8Array): BodyInit {
  if (data instanceof Blob) {
    return data;
  }
  return toArrayBuffer(data);
}

/**
 * Convert data to body suitable for XMLHttpRequest
 */
function toXHRBody(
  data: Blob | Buffer | ArrayBuffer | Uint8Array,
): XMLHttpRequestBodyInit {
  if (data instanceof Blob) {
    return data;
  }
  return toArrayBuffer(data);
}

/**
 * Upload a file directly to the server (server-side upload)
 *
 * Used for track audio, cover art, and art resource uploads when
 * running in a server environment. The HttpClient now supports binary
 * uploads natively - just pass the binary data as the body.
 *
 * @example
 * ```typescript
 * // Upload track audio
 * await uploadDirect(
 *   http,
 *   `/connect/v2/tracks/${trackId}/upload/song.wav`,
 *   audioBuffer,
 *   'song.wav',
 *   { contentType: 'audio/wav' }
 * )
 *
 * // Upload cover art
 * await uploadDirect(
 *   http,
 *   `/connect/v2/releases/${releaseId}/cover_art/upload/cover.jpg`,
 *   imageBuffer,
 *   'cover.jpg'
 * )
 * ```
 */
export async function uploadDirect(
  http: HttpClient,
  uploadPath: string,
  data: BinaryData,
  filename: string,
  options: UploadOptions = {},
): Promise<void> {
  const { contentType, signal } = options;
  const mimeType = contentType ?? detectMimeType(filename);

  // HttpClient now supports binary uploads natively
  await http.request("PUT", uploadPath, {
    body: data,
    headers: {
      "Content-Type": mimeType,
    },
    signal,
  });
}

/**
 * Get a presigned URL for client-side upload
 *
 * Used for uploading files from a browser environment.
 *
 * @example
 * ```typescript
 * const presigned = await getPresignedUrl(http, `/connect/${trackId}/presigned_url/`)
 * // Then PUT directly to presigned.url from the client
 * ```
 */
export async function getPresignedUrl(
  http: HttpClient,
  presignedUrlPath: string,
): Promise<PresignedUrlResponse> {
  return http.get<PresignedUrlResponse>(presignedUrlPath);
}

/**
 * Upload a file using a presigned URL
 *
 * This makes a direct PUT request to the presigned URL (typically S3/R2),
 * not going through the OpenPlay API.
 *
 * @example
 * ```typescript
 * // Get presigned URL
 * const presigned = await getPresignedUrl(http, `/connect/${trackId}/presigned_url/`)
 *
 * // Upload directly to storage
 * await uploadToPresignedUrl(presigned.url, audioFile, {
 *   contentType: 'audio/wav',
 *   onProgress: (loaded, total) => console.log(`${loaded}/${total}`)
 * })
 * ```
 */
export async function uploadToPresignedUrl(
  presignedUrl: string,
  data: Blob | Buffer | ArrayBuffer | Uint8Array,
  filename: string,
  options: UploadOptions = {},
): Promise<void> {
  const { contentType, onProgress, signal } = options;
  const mimeType = contentType ?? detectMimeType(filename);
  const totalSize = getDataSize(data);

  // For progress tracking with XMLHttpRequest (browser environment)
  if (typeof XMLHttpRequest !== "undefined" && onProgress) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          onProgress(event.loaded, event.total);
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve();
        } else {
          reject(new Error(`Upload failed with status ${xhr.status}`));
        }
      });

      xhr.addEventListener("error", () => {
        reject(new Error("Upload failed"));
      });

      xhr.addEventListener("abort", () => {
        reject(new Error("Upload aborted"));
      });

      signal?.addEventListener("abort", () => xhr.abort());

      xhr.open("PUT", presignedUrl);
      xhr.setRequestHeader("Content-Type", mimeType);
      xhr.send(toXHRBody(data));
    });
  }

  // Fallback to fetch (no progress tracking)
  const response = await fetch(presignedUrl, {
    method: "PUT",
    body: toFetchBody(data),
    headers: {
      "Content-Type": mimeType,
      "Content-Length": String(totalSize),
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Upload failed with status ${response.status}`);
  }

  // Report completion
  onProgress?.(totalSize, totalSize);
}

/**
 * Full client-side upload flow: get presigned URL, then upload
 *
 * @example
 * ```typescript
 * await uploadWithPresignedUrl(
 *   http,
 *   `/connect/${trackId}/presigned_url/`,
 *   audioFile,
 *   'song.wav',
 *   { onProgress: (loaded, total) => console.log(`${(loaded/total*100).toFixed(0)}%`) }
 * )
 * ```
 */
export async function uploadWithPresignedUrl(
  http: HttpClient,
  presignedUrlPath: string,
  data: Blob | Buffer | ArrayBuffer | Uint8Array,
  filename: string,
  options: UploadOptions = {},
): Promise<PresignedUrlResponse> {
  // Get presigned URL
  const presigned = await getPresignedUrl(http, presignedUrlPath);

  // Upload to presigned URL
  await uploadToPresignedUrl(presigned.url, data, filename, options);

  return presigned;
}
