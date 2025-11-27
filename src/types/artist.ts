/**
 * Artist types for OpenPlay Music API
 *
 * Generated from openplay-docs/definitions.json with ALL documented fields
 */

import type {
  CommonSearchFilters,
  ISODateTime,
  OpenPlayId,
  PaginatedResponse,
} from "./common";

// =============================================================================
// Search Types
// =============================================================================

/** Artist search query parameters */
export interface ArtistSearchParams extends CommonSearchFilters {
  /** Filter by name */
  name?: string;
  /** Page number */
  page?: number;
}

/** Artist list item (returned in search results) */
export interface ArtistListItem {
  /** Unique ID */
  id: OpenPlayId;
  /** Artist name */
  name: string;
}

/** Artist search response */
export type ArtistSearchResponse = PaginatedResponse<ArtistListItem>;

// =============================================================================
// Full Artist Type - ALL Fields from definitions.json
// =============================================================================

/**
 * Full artist record with ALL documented fields
 */
export interface Artist {
  /** Unique ID */
  id: OpenPlayId;
  /** Artist name (protected key - triggers 409 on concurrent create) */
  name: string;

  // ---------------------------------------------------------------------------
  // Industry Identifiers
  // ---------------------------------------------------------------------------
  /** DMG system ID */
  dmg_id?: OpenPlayId | null;
  /** IPI base number */
  ipi_base_number?: string | null;
  /** IPI name numbers (array for multiple affiliations) */
  ipi_name_numbers?: string[];
  /** ISNI (International Standard Name Identifier) - not in Get response but commonly used */
  isni?: string | null;

  // ---------------------------------------------------------------------------
  // Contact & Control
  // ---------------------------------------------------------------------------
  /** Email address */
  email?: string | null;
  /** Whether rights are controlled */
  rights_controlled?: boolean;
  /** USA license indicator */
  usa_license_indicator?: string | null;

  // ---------------------------------------------------------------------------
  // Optional fields (may be used in some implementations)
  // ---------------------------------------------------------------------------
  /** Sort name (for alphabetical ordering) */
  sort_name?: string | null;
  /** Alternative names/aliases */
  aliases?: string[] | null;
  /** Artist biography */
  biography?: string | null;
  /** Country of origin */
  country?: string | null;
  /** Apple Music ID */
  apple_music_id?: string | null;
  /** Spotify ID */
  spotify_id?: string | null;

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
 * Input for creating an artist
 *
 * `name` is required and is a protected key
 */
export interface CreateArtistInput {
  /** Artist name (required, protected key) */
  name: string;

  // Industry Identifiers
  /** IPI base number */
  ipi_base_number?: string | null;
  /** IPI name numbers */
  ipi_name_numbers?: string[];
  /** ISNI */
  isni?: string | null;

  // Contact & Control
  /** Email address */
  email?: string | null;
  /** Whether rights are controlled */
  rights_controlled?: boolean;
  /** USA license indicator */
  usa_license_indicator?: string | null;

  // Optional fields
  /** Sort name */
  sort_name?: string | null;
  /** Alternative names/aliases */
  aliases?: string[] | null;
  /** Artist biography */
  biography?: string | null;
  /** Country of origin */
  country?: string | null;
  /** Apple Music ID */
  apple_music_id?: string | null;
  /** Spotify ID */
  spotify_id?: string | null;
}

/** Input for updating an artist */
export type UpdateArtistInput = Partial<CreateArtistInput>;
