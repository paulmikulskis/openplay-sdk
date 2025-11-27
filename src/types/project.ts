/**
 * Project types for OpenPlay Music API
 * Projects group releases for organizational purposes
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

/** Project search query parameters */
export interface ProjectSearchParams extends CommonSearchFilters {
  /** Filter by project number */
  project_number?: string;
  /** Filter by artist IDs */
  artist_id?: OpenPlayId[];
  /** Page number */
  page?: number;
}

/** Project list item (returned in search results) */
export interface ProjectListItem {
  /** Unique ID */
  id: OpenPlayId;
  /** Project title */
  title: string;
  /** Project number */
  project_number?: string | null;
}

/** Project search response */
export type ProjectSearchResponse = PaginatedResponse<ProjectListItem>;

// =============================================================================
// Full Project Type - ALL Fields from definitions.json
// =============================================================================

/**
 * Full project record with ALL documented fields
 */
export interface Project {
  /** Unique ID */
  id: OpenPlayId;
  /** Project title (required) */
  title: string;
  /** Project number (protected key - triggers 409 on concurrent create) */
  project_number: string;
  /** Project type */
  project_type: string;
  /** Master/parent project ID */
  master_project_id?: OpenPlayId | null;

  // ---------------------------------------------------------------------------
  // Additional fields (may be used in some implementations)
  // ---------------------------------------------------------------------------
  /** Description */
  description?: string | null;
  /** Status */
  status?: string | null;
  /** Associated artist ID */
  artist_id?: OpenPlayId | null;
  /** Associated label ID */
  label_id?: OpenPlayId | null;
  /** Release IDs in this project */
  release_ids?: OpenPlayId[];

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
 * Input for creating a project
 *
 * `title` and `project_type` are required
 */
export interface CreateProjectInput {
  /** Project title (required) */
  title: string;
  /** Project type (required) */
  project_type: string;
  /** Project number (protected key) */
  project_number?: string | null;
  /** Master/parent project ID */
  master_project_id?: OpenPlayId | null;
  /** Description */
  description?: string | null;
  /** Status */
  status?: string | null;
  /** Associated artist ID */
  artist_id?: OpenPlayId | null;
  /** Associated label ID */
  label_id?: OpenPlayId | null;
  /** Release IDs to include */
  release_ids?: OpenPlayId[];
}

/** Input for updating a project */
export type UpdateProjectInput = Partial<CreateProjectInput>;
