/**
 * Cover Art types for OpenPlay Music API
 * Represents album artwork and associated images
 *
 * Generated from openplay-docs/definitions.json with ALL documented fields
 */

import type { ISODateTime, OpenPlayId } from "./common";
import type { ParentalAdvisory } from "./enums";

// =============================================================================
// File Types
// =============================================================================

/** Cover art file information */
export interface CoverArtFile {
  /** File ID */
  id: OpenPlayId;
  /** Original filename */
  filename: string;
  /** File size in bytes */
  size?: number;
  /** Image format (e.g., JPEG, PNG) */
  format?: string;
  /** Image width in pixels */
  width?: number;
  /** Image height in pixels */
  height?: number;
  /** Download URL (when available) */
  download_url?: string;
  /** Upload status */
  status?: "pending" | "processing" | "ready" | "error";
}

// =============================================================================
// Full CoverArt Type - ALL Fields from definitions.json
// =============================================================================

/**
 * Full cover art record with ALL documented fields
 */
export interface CoverArt {
  /** Unique ID */
  id: OpenPlayId;
  /** Title/description */
  title?: string | null;
  /** Resource number */
  resource_number?: string | null;
  /** Parental advisory on cover */
  parental_advisory?: ParentalAdvisory | null;

  // ---------------------------------------------------------------------------
  // Additional fields (may be used in some implementations)
  // ---------------------------------------------------------------------------
  /** Art type (e.g., 'Front', 'Back', 'Booklet') */
  art_type?: string | null;
  /** Primary/main image flag */
  primary?: boolean;
  /** Associated release ID */
  release_id?: OpenPlayId | null;
  /** Image file information */
  file?: CoverArtFile | null;
  /** URL to the image */
  url?: string | null;

  // ---------------------------------------------------------------------------
  // Dates
  // ---------------------------------------------------------------------------
  /** Record creation timestamp */
  created_at?: ISODateTime;
  /** Record update timestamp */
  updated_at?: ISODateTime;
  /** Record deletion timestamp */
  deleted_at?: ISODateTime | null;
  /** Whether record is deleted */
  deleted?: boolean;
}

// =============================================================================
// Input Types for Create/Update
// =============================================================================

/**
 * Input for creating cover art
 */
export interface CreateCoverArtInput {
  /** Title/description */
  title?: string | null;
  /** Resource number */
  resource_number?: string | null;
  /** Parental advisory */
  parental_advisory?: ParentalAdvisory | null;
  /** Art type */
  art_type?: string | null;
  /** Primary/main image flag */
  primary?: boolean;
  /** Associated release ID */
  release_id?: OpenPlayId | null;
}

/** Input for updating cover art */
export type UpdateCoverArtInput = Partial<CreateCoverArtInput>;

// =============================================================================
// Presigned URL Response
// =============================================================================

/** Presigned URL response for client-side uploads */
export interface PresignedUrlResponse {
  /** Presigned upload URL */
  url: string;
  /** URL expiration timestamp */
  expires_at?: string;
  /** HTTP method to use (typically PUT) */
  method?: string;
  /** Required headers for the upload */
  headers?: Record<string, string>;
}
