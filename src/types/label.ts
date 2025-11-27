/**
 * Label types for OpenPlay Music API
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
// Distribution Group Types
// =============================================================================

/** Territory region within a distribution group */
export interface DistributionRegion {
  /** Region ID */
  id: OpenPlayId;
  /** Region name */
  name: string;
  /** Territory codes included in this region */
  territory_codes: string[];
}

/** Distribution group configuration */
export interface DistributionGroup {
  /** Distribution group ID */
  id: OpenPlayId;
  /** Distribution group name */
  name: string;
  /** Whether the group is active */
  active: boolean;
  /** Regions within this distribution group */
  regions: DistributionRegion[];
}

// =============================================================================
// Search Types
// =============================================================================

/** Label search query parameters */
export interface LabelSearchParams extends CommonSearchFilters {
  /** Filter by name */
  name?: string;
  /** Page number */
  page?: number;
}

/** Label list item (returned in search results) */
export interface LabelListItem {
  /** Unique ID */
  id: OpenPlayId;
  /** Label name */
  name: string;
}

/** Label search response */
export type LabelSearchResponse = PaginatedResponse<LabelListItem>;

// =============================================================================
// Full Label Type - ALL Fields from definitions.json
// =============================================================================

/**
 * Full label record with ALL documented fields
 */
export interface Label {
  /** Unique ID */
  id: OpenPlayId;
  /** Label name (protected key - triggers 409 on concurrent create) */
  name: string;

  // ---------------------------------------------------------------------------
  // Distribution Configuration
  // ---------------------------------------------------------------------------
  /** Distribution groups with territory configurations */
  distribution_groups?: DistributionGroup[];

  // ---------------------------------------------------------------------------
  // Optional fields (may be used in some implementations)
  // ---------------------------------------------------------------------------
  /** GRid issuer code */
  grid_issuer_code?: string | null;
  /** Label code */
  label_code?: string | null;
  /** Parent label ID */
  parent_label_id?: OpenPlayId | null;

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

/** Input for creating a distribution region */
export interface CreateDistributionRegionInput {
  /** Region name */
  name: string;
  /** Territory codes */
  territory_codes: string[];
}

/** Input for creating a distribution group */
export interface CreateDistributionGroupInput {
  /** Distribution group name */
  name: string;
  /** Whether the group is active */
  active?: boolean;
  /** Regions */
  regions?: CreateDistributionRegionInput[];
}

/**
 * Input for creating a label
 *
 * `name` is required and is a protected key
 */
export interface CreateLabelInput {
  /** Label name (required, protected key) */
  name: string;

  // Distribution Configuration
  /** Distribution groups */
  distribution_groups?: CreateDistributionGroupInput[];

  // Optional fields
  /** GRid issuer code */
  grid_issuer_code?: string | null;
  /** Label code */
  label_code?: string | null;
  /** Parent label ID */
  parent_label_id?: OpenPlayId | null;
}

/** Input for updating a label */
export type UpdateLabelInput = Partial<CreateLabelInput>;
