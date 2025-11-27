/**
 * Publisher types for OpenPlay Music API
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

/** Publisher search query parameters */
export interface PublisherSearchParams extends CommonSearchFilters {
  /** Filter by name */
  name?: string;
  /** Page number */
  page?: number;
}

/** Publisher list item (returned in search results) */
export interface PublisherListItem {
  /** Unique ID */
  id: OpenPlayId;
  /** Publisher name */
  name: string;
}

/** Publisher search response */
export type PublisherSearchResponse = PaginatedResponse<PublisherListItem>;

// =============================================================================
// Full Publisher Type - ALL Fields from definitions.json
// =============================================================================

/**
 * Full publisher record with ALL documented fields
 */
export interface Publisher {
  /** Unique ID */
  id: OpenPlayId;
  /** Publisher name (protected key - triggers 409 on concurrent create) */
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
  /** PRO affiliation (e.g., ASCAP, BMI, SESAC) */
  pro_affiliation?: string | null;
  /** Publisher number/code */
  publisher_number?: string | null;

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
 * Input for creating a publisher
 *
 * `name` is required and is a protected key
 */
export interface CreatePublisherInput {
  /** Publisher name (required, protected key) */
  name: string;

  // Industry Identifiers
  /** IPI base number */
  ipi_base_number?: string | null;
  /** IPI name numbers */
  ipi_name_numbers?: string[];

  // Contact & Control
  /** Email address */
  email?: string | null;
  /** Whether rights are controlled */
  rights_controlled?: boolean;
  /** USA license indicator */
  usa_license_indicator?: string | null;

  // Optional fields
  /** PRO affiliation */
  pro_affiliation?: string | null;
  /** Publisher number/code */
  publisher_number?: string | null;
}

/** Input for updating a publisher */
export type UpdatePublisherInput = Partial<CreatePublisherInput>;
