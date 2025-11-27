/**
 * Art Resource types for OpenPlay Music API
 * Represents general artwork and media resources
 *
 * Generated from openplay-docs/definitions.json with ALL documented fields
 */

import type {
  CommonSearchFilters,
  ISODateTime,
  OpenPlayId,
  PaginatedResponse,
} from "./common";
import type { ParentalAdvisory } from "./enums";

// =============================================================================
// Search Types
// =============================================================================

/** Art resource search query parameters */
export interface ArtResourceSearchParams extends CommonSearchFilters {
  /** Page number */
  page?: number;
}

/** Art resource list item (returned in search results) */
export interface ArtResourceListItem {
  /** Unique ID */
  id: OpenPlayId;
  /** Resource title */
  title: string;
  /** Resource type */
  resource_type?: string | null;
}

/** Art resource search response */
export type ArtResourceSearchResponse = PaginatedResponse<ArtResourceListItem>;

// =============================================================================
// File Types
// =============================================================================

/** Art resource file information */
export interface ArtResourceFile {
  /** File ID */
  id: OpenPlayId;
  /** Original filename */
  filename: string;
  /** File size in bytes */
  size?: number;
  /** File format/MIME type */
  format?: string;
  /** Download URL (when available) */
  download_url?: string;
  /** Upload status */
  status?: "pending" | "processing" | "ready" | "error";
}

// =============================================================================
// Full ArtResource Type - ALL Fields from definitions.json
// =============================================================================

/**
 * Full art resource record with ALL documented fields
 */
export interface ArtResource {
  /** Unique ID */
  id: OpenPlayId;
  /** Resource title */
  title?: string | null;
  /** Resource number */
  resource_number?: string | null;
  /** Parental advisory */
  parental_advisory?: ParentalAdvisory | null;
  /** Text content */
  text?: string | null;

  // ---------------------------------------------------------------------------
  // Additional fields (may be used in some implementations)
  // ---------------------------------------------------------------------------
  /** Resource type (e.g., 'Cover', 'Promotional', 'Press Kit') */
  resource_type?: string | null;
  /** Description */
  description?: string | null;
  /** Associated release ID */
  release_id?: OpenPlayId | null;
  /** Associated track ID */
  track_id?: OpenPlayId | null;
  /** Associated artist ID */
  artist_id?: OpenPlayId | null;
  /** File information */
  file?: ArtResourceFile | null;
  /** URL to the resource */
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
 * Input for updating an art resource
 *
 * Note: Art resources typically cannot be created directly via API,
 * only updated after being associated with a release
 */
export interface UpdateArtResourceInput {
  /** Resource title */
  title?: string | null;
  /** Resource number */
  resource_number?: string | null;
  /** Parental advisory */
  parental_advisory?: ParentalAdvisory | null;
  /** Text content */
  text?: string | null;
  /** Resource type */
  resource_type?: string | null;
  /** Description */
  description?: string | null;
  /** Associated release ID */
  release_id?: OpenPlayId | null;
  /** Associated track ID */
  track_id?: OpenPlayId | null;
  /** Associated artist ID */
  artist_id?: OpenPlayId | null;
}
