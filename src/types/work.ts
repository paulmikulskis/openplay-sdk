/**
 * Work types for OpenPlay Music API
 * A Work represents the underlying composition (song) separate from recordings
 *
 * Generated from openplay-docs/definitions.json with ALL documented fields
 */

import type {
  CommonSearchFilters,
  ISODateTime,
  OpenPlayId,
  PaginatedResponse,
} from "./common";
import type { PublisherContribution, WorkContribution } from "./contribution";
import type { WorkLanguage } from "./enums";

// =============================================================================
// Partner IDs
// =============================================================================

/** Partner ID for work */
export interface WorkPartnerId {
  /** Partner ID record ID */
  id: OpenPlayId;
  /** Partner name/identifier */
  name: string;
  /** Partner-specific value/ID */
  value: string;
}

// =============================================================================
// Search Types
// =============================================================================

/** Work search query parameters */
export interface WorkSearchParams extends CommonSearchFilters {
  /** Filter by ISWC */
  iswc?: string;
  /** Filter by artist IDs */
  artist_id?: OpenPlayId[];
  /** Filter by keywords */
  keywords?: string[];
  /** Page number */
  page?: number;
}

/** Work list item (returned in search results) */
export interface WorkListItem {
  /** Unique ID */
  id: OpenPlayId;
  /** Work title */
  title: string;
  /** ISWC (International Standard Musical Work Code) */
  iswc?: string | null;
}

/** Work search response */
export type WorkSearchResponse = PaginatedResponse<WorkListItem>;

// =============================================================================
// Full Work Type - ALL Fields from definitions.json
// =============================================================================

/**
 * Full work record with ALL documented fields
 *
 * Fields organized by category for maintainability
 */
export interface Work {
  // ---------------------------------------------------------------------------
  // Identification
  // ---------------------------------------------------------------------------
  /** Unique ID */
  id: OpenPlayId;
  /** Work title (required) */
  title: string;
  /** ISWC (International Standard Musical Work Code) */
  iswc?: string | null;
  /** DMG system ID */
  dmg_id?: OpenPlayId | null;
  /** Label work code */
  label_work_code?: string | null;

  // ---------------------------------------------------------------------------
  // Classification
  // ---------------------------------------------------------------------------
  /** Music type */
  music_type?: string;
  /** Language of the work */
  language?: WorkLanguage | null;

  // ---------------------------------------------------------------------------
  // Content
  // ---------------------------------------------------------------------------
  /** Work description */
  description?: string | null;
  /** Lyrics */
  lyrics?: string | null;
  /** Keywords/tags */
  keywords?: string | null;
  /** Alternative titles */
  alternate_titles?: string[] | null;
  /** Contains AI-generated content */
  contains_ai?: boolean;

  // ---------------------------------------------------------------------------
  // Contributions
  // ---------------------------------------------------------------------------
  /** Songwriter/composer contributions */
  contributions?: WorkContribution[];
  /** Publisher contributions */
  publishers?: PublisherContribution[];

  // ---------------------------------------------------------------------------
  // Copyright
  // ---------------------------------------------------------------------------
  /** Copyright year */
  copyright_year?: number | null;

  // ---------------------------------------------------------------------------
  // Agency
  // ---------------------------------------------------------------------------
  /** Agency name */
  agency?: string | null;

  // ---------------------------------------------------------------------------
  // Partner IDs
  // ---------------------------------------------------------------------------
  /** Partner IDs (external system references) */
  partner_ids?: WorkPartnerId[];

  // ---------------------------------------------------------------------------
  // MPM (Music Publishing Management) Fields
  // ---------------------------------------------------------------------------
  /** MPM family number */
  mpm_family_number?: string | null;
  /** MPM family description */
  mpm_family_description?: string | null;
  /** MPM product number */
  mpm_product_number?: string | null;
  /** MPM product description */
  mpm_product_description?: string | null;
  /** MPM category/subcategory */
  mpm_category_subcategory?: string | null;
  /** MPM issue - mechanical */
  mpm_issue_mechanical?: string | null;
  /** MPM issue - performance */
  mpm_issue_performance?: string | null;
  /** MPM issue - sync */
  mpm_issue_sync?: string | null;
  /** MPM issue - print */
  mpm_issue_print?: string | null;
  /** MPM issue - other */
  mpm_issue_other?: string | null;

  // ---------------------------------------------------------------------------
  // Profit & Finance
  // ---------------------------------------------------------------------------
  /** Profit by product */
  profit_by_product?: string | null;
  /** Profit by product code */
  profit_by_product_code?: string | null;
  /** Producer author */
  producer_author?: string | null;
  /** Producer share */
  producer_share?: string | null;
  /** Made for market */
  made_for_market?: string | null;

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

/** Input for creating a partner ID */
export interface CreateWorkPartnerIdInput {
  /** Partner name */
  name: string;
  /** Partner value */
  value: string;
}

/**
 * Input for creating a work
 *
 * All fields except `title` are optional
 */
export interface CreateWorkInput {
  // Identification
  /** Work title (required) */
  title: string;
  /** ISWC */
  iswc?: string | null;
  /** Label work code */
  label_work_code?: string | null;

  // Classification
  /** Music type */
  music_type?: string;
  /** Language */
  language?: WorkLanguage | null;

  // Content
  /** Description */
  description?: string | null;
  /** Lyrics */
  lyrics?: string | null;
  /** Keywords/tags */
  keywords?: string | null;
  /** Alternative titles */
  alternate_titles?: string[] | null;
  /** Contains AI-generated content */
  contains_ai?: boolean;

  // Contributions
  /** Songwriter/composer contributions */
  contributions?: WorkContribution[];
  /** Publisher contributions */
  publishers?: PublisherContribution[];

  // Copyright
  /** Copyright year */
  copyright_year?: number | null;

  // Agency
  /** Agency name */
  agency?: string | null;

  // Partner IDs
  /** Partner IDs */
  partner_ids?: CreateWorkPartnerIdInput[];

  // MPM Fields
  /** MPM family number */
  mpm_family_number?: string | null;
  /** MPM family description */
  mpm_family_description?: string | null;
  /** MPM product number */
  mpm_product_number?: string | null;
  /** MPM product description */
  mpm_product_description?: string | null;
  /** MPM category/subcategory */
  mpm_category_subcategory?: string | null;
  /** MPM issue - mechanical */
  mpm_issue_mechanical?: string | null;
  /** MPM issue - performance */
  mpm_issue_performance?: string | null;
  /** MPM issue - sync */
  mpm_issue_sync?: string | null;
  /** MPM issue - print */
  mpm_issue_print?: string | null;
  /** MPM issue - other */
  mpm_issue_other?: string | null;

  // Profit & Finance
  /** Profit by product */
  profit_by_product?: string | null;
  /** Profit by product code */
  profit_by_product_code?: string | null;
  /** Producer author */
  producer_author?: string | null;
  /** Producer share */
  producer_share?: string | null;
  /** Made for market */
  made_for_market?: string | null;
}

/** Input for updating a work */
export type UpdateWorkInput = Partial<CreateWorkInput>;

// =============================================================================
// Nested Work Types (used within Tracks)
// =============================================================================

/**
 * Work as nested within a track response
 *
 * Contains full work data when expanded
 */
export interface TrackWork {
  /** Work ID */
  id?: OpenPlayId;
  /** Work title */
  title?: string;
  /** ISWC */
  iswc?: string | null;
  /** DMG ID */
  dmg_id?: OpenPlayId | null;
  /** Label work code */
  label_work_code?: string | null;

  // Classification
  /** Music type */
  music_type?: string;
  /** Language */
  language?: WorkLanguage | null;

  // Content
  /** Description */
  description?: string | null;
  /** Lyrics */
  lyrics?: string | null;
  /** Keywords/tags */
  keywords?: string | null;
  /** Contains AI-generated content */
  contains_ai?: boolean;

  // Contributions
  /** Songwriter/composer contributions */
  contributions?: WorkContribution[];
  /** Publisher contributions */
  publishers?: PublisherContribution[];

  // Copyright
  /** Copyright year */
  copyright_year?: number | null;

  // Agency
  /** Agency name */
  agency?: string | null;

  // Partner IDs
  /** Partner IDs */
  partner_ids?: WorkPartnerId[];

  // MPM Fields
  /** MPM family number */
  mpm_family_number?: string | null;
  /** MPM family description */
  mpm_family_description?: string | null;
  /** MPM product number */
  mpm_product_number?: string | null;
  /** MPM product description */
  mpm_product_description?: string | null;
  /** MPM category/subcategory */
  mpm_category_subcategory?: string | null;
  /** MPM issue - mechanical */
  mpm_issue_mechanical?: string | null;
  /** MPM issue - performance */
  mpm_issue_performance?: string | null;
  /** MPM issue - sync */
  mpm_issue_sync?: string | null;
  /** MPM issue - print */
  mpm_issue_print?: string | null;
  /** MPM issue - other */
  mpm_issue_other?: string | null;

  // Profit & Finance
  /** Profit by product */
  profit_by_product?: string | null;
  /** Profit by product code */
  profit_by_product_code?: string | null;
  /** Producer author */
  producer_author?: string | null;
  /** Producer share */
  producer_share?: string | null;
  /** Made for market */
  made_for_market?: string | null;
}
