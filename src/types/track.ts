/**
 * Track types for OpenPlay Music API
 * A Track represents a specific audio recording
 *
 * Generated from openplay-docs/definitions.json with ALL documented fields
 */

import type {
  CommonSearchFilters,
  ISODate,
  ISODateTime,
  OpenPlayId,
  PaginatedResponse,
} from "./common";
import type { Contribution, PrimaryContribution } from "./contribution";
import type {
  AudioLanguage,
  DmgRecordingType,
  Genre,
  MetadataLanguage,
  ParentalAdvisory,
  RestrictedUse,
} from "./enums";
import type { TrackTerritoryRights } from "./territory";
import type { TrackWork } from "./work";

// =============================================================================
// Partner IDs (shared with Release)
// =============================================================================

/** Partner ID for track */
export interface TrackPartnerId {
  /** Partner ID record ID */
  id: OpenPlayId;
  /** Partner name/identifier */
  name: string;
  /** Partner-specific value/ID */
  value: string;
}

// =============================================================================
// Rights Holders
// =============================================================================

/** Rights holder information for a track */
export interface RightsHolder {
  /** Rights holder record ID */
  id: OpenPlayId;
  /** Rights holder name */
  rights_holder_name: string;
  /** Rights holder type */
  rights_holder_type: string;
  /** Rights share percentage */
  rights_share?: string | null;
  /** Rights use type */
  rights_use_type?: string | null;
  /** Territory for rights */
  territory?: string | null;
  /** Rights begin date */
  rights_begin_date?: ISODate | null;
  /** Rights expiration date */
  rights_expiration_date?: ISODate | null;
  /** Restrictions on rights */
  restrictions?: string[];
}

// =============================================================================
// Union Details
// =============================================================================

/** Union agreement details for a track */
export interface UnionDetails {
  /** Union details record ID */
  id: OpenPlayId;
  /** Agreement type */
  agreement_type: string;
  /** AFM agreement details */
  afm_agreement?: string | null;
  /** SAG agreement details */
  sag_agreement?: string | null;
}

// =============================================================================
// Search Types
// =============================================================================

/** Track search query parameters */
export interface TrackSearchParams extends CommonSearchFilters {
  /** Filter by ISRC */
  isrc?: string;
  /** Filter by work IDs */
  work_id?: OpenPlayId[];
  /** Filter by artist IDs */
  artist_id?: OpenPlayId[];
  /** Filter by release IDs */
  release_id?: OpenPlayId[];
  /** Filter by keywords */
  keywords?: string[];
  /** Page number */
  page?: number;
}

/** Track list item (returned in search results) */
export interface TrackListItem {
  /** Unique ID */
  id: OpenPlayId;
  /** Track title */
  title: string;
  /** ISRC (International Standard Recording Code) */
  isrc?: string | null;
}

/** Track search response */
export type TrackSearchResponse = PaginatedResponse<TrackListItem>;

// =============================================================================
// Audio File Types
// =============================================================================

/** Audio file information */
export interface TrackAudioFile {
  /** File ID */
  id: OpenPlayId;
  /** Original filename */
  filename: string;
  /** File size in bytes */
  size?: number;
  /** Audio format (e.g., WAV, MP3) */
  format?: string;
  /** Sample rate in Hz */
  sample_rate?: number;
  /** Bit depth */
  bit_depth?: number;
  /** Duration in seconds */
  duration?: number;
  /** Download URL (when include_files=true) */
  download_url?: string;
  /** Upload status */
  status?: "pending" | "processing" | "ready" | "error";
}

// =============================================================================
// Full Track Type - ALL Fields from definitions.json
// =============================================================================

/**
 * Full track record with ALL documented fields
 *
 * Fields organized by category for maintainability
 */
export interface Track {
  // ---------------------------------------------------------------------------
  // Identification
  // ---------------------------------------------------------------------------
  /** Unique ID */
  id: OpenPlayId;
  /** Track title (required) */
  title: string;
  /** Display title override */
  display_title?: string | null;
  /** Version title (e.g., 'Live', 'Remix') */
  version_title?: string | null;
  /** Version display title */
  version_display_title?: string | null;
  /** ISRC (International Standard Recording Code) - protected key */
  isrc?: string | null;
  /** DMG system ID */
  dmg_id?: OpenPlayId | null;
  /** Track type */
  track_type?: string;

  // ---------------------------------------------------------------------------
  // Classification
  // ---------------------------------------------------------------------------
  /** Primary genre */
  genre?: Genre | null;
  /** Sub-genre */
  sub_genre?: string | null;
  /** Music type */
  music_type?: string | null;
  /** DMG recording type */
  dmg_recording_type?: DmgRecordingType | null;
  /** Audio presentation format */
  audio_presentation?: string | null;
  /** Data track flag (non-audio track) */
  data_track?: boolean;

  // ---------------------------------------------------------------------------
  // Artists & Contributions
  // ---------------------------------------------------------------------------
  /** Artist display name */
  artist_display_name?: string | null;
  /** Artist type */
  artist_type?: string | null;
  /** Name format */
  name_format?: string | null;
  /** Primary contributions (main artists) */
  primary_contributions?: PrimaryContribution[];
  /** All contributions */
  contributions?: Contribution[];

  // ---------------------------------------------------------------------------
  // Label
  // ---------------------------------------------------------------------------
  /** Label name */
  label?: string | null;

  // ---------------------------------------------------------------------------
  // Language
  // ---------------------------------------------------------------------------
  /** Audio language */
  audio_language?: AudioLanguage | null;
  /** Metadata language */
  metadata_language?: MetadataLanguage | null;
  /** Metadata language country */
  metadata_language_country?: string | null;

  // ---------------------------------------------------------------------------
  // Technical Details
  // ---------------------------------------------------------------------------
  /** Duration (as string, format varies) */
  duration?: string | null;
  /** Preview in duration/position */
  preview_in?: string;
  /** Sample length */
  sample_length?: string;

  // ---------------------------------------------------------------------------
  // Recording Details
  // ---------------------------------------------------------------------------
  /** Primary recording location */
  primary_recording_location?: string | null;
  /** Recording location detail */
  recording_location_detail?: string | null;
  /** Other recording locations */
  other_recording_locations?: string[] | null;
  /** Mastering location detail */
  mastering_location_detail?: string | null;
  /** Mixing location detail */
  mixing_location_detail?: string | null;
  /** Recording end date year */
  recording_end_date_year?: number | null;
  /** Session type */
  session_type?: string | null;
  /** Session performance type */
  session_performance_type?: string | null;

  // ---------------------------------------------------------------------------
  // Dates
  // ---------------------------------------------------------------------------
  /** Initial schedule date */
  initial_schedule_date?: ISODate | null;
  /** Last delivery date */
  last_delivery_date?: ISODate | null;
  /** Record creation timestamp */
  created_at?: ISODateTime;
  /** Record update timestamp */
  updated_at?: ISODateTime;
  /** Record deletion timestamp */
  deleted_at?: ISODateTime | null;
  /** Whether record is deleted */
  deleted?: boolean;

  // ---------------------------------------------------------------------------
  // Copyright Lines (P-line, C-line, V-line)
  // ---------------------------------------------------------------------------
  /** P-line year (phonogram copyright) */
  pline_year?: number | null;
  /** P-line owner */
  pline_owner?: string | null;
  /** P-line license */
  pline_license?: string | null;
  /** C-line year (copyright) */
  cline_year?: number | null;
  /** C-line owner */
  cline_owner?: string | null;
  /** C-line license */
  cline_license?: string | null;
  /** V-line (video copyright) */
  vline?: string | null;

  // ---------------------------------------------------------------------------
  // Content & Notes
  // ---------------------------------------------------------------------------
  /** Keywords/tags */
  keywords?: string | null;
  /** Notes */
  notes?: string | null;
  /** Misc label copy */
  misc_label_copy?: string | null;
  /** Parental advisory */
  parental_advisory?: ParentalAdvisory | null;

  // ---------------------------------------------------------------------------
  // Works & Compositions
  // ---------------------------------------------------------------------------
  /** Associated work IDs */
  work_ids?: OpenPlayId[];
  /** Associated works (full objects) */
  works?: TrackWork[];

  // ---------------------------------------------------------------------------
  // Distribution & Status
  // ---------------------------------------------------------------------------
  /** Send to distributor flag */
  send_to_distributor?: boolean;
  /** Financial ready flag */
  financial_ready?: boolean;
  /** Sent to financial apps flag */
  sent_to_financial_apps?: boolean;

  // ---------------------------------------------------------------------------
  // Rights & Restrictions
  // ---------------------------------------------------------------------------
  /** Restricted use */
  restricted_use?: RestrictedUse | null;
  /** Restricted use notes */
  restricted_use_notes?: string | null;
  /** Rights holders */
  rights_holders?: RightsHolder[];
  /** Made for market */
  made_for_market?: string | null;
  /** Contains AI-generated content */
  contains_ai?: boolean;
  /** Contains samples */
  contains_samples?: boolean;

  // ---------------------------------------------------------------------------
  // Union & Legal
  // ---------------------------------------------------------------------------
  /** Union details */
  union_details?: UnionDetails[];

  // ---------------------------------------------------------------------------
  // Partner IDs
  // ---------------------------------------------------------------------------
  /** Partner IDs (external system references) */
  partner_ids?: TrackPartnerId[];

  // ---------------------------------------------------------------------------
  // Disney+ Fields
  // ---------------------------------------------------------------------------
  /** Disney+ program ID */
  disney_plus_program_id?: string | null;
  /** Disney+ radar ID */
  disney_plus_radar_id?: string | null;
  /** Disney+ type */
  disney_plus_type?: string | null;
  /** Disney+ genre */
  disney_plus_genre?: string | null;
  /** Disney+ creative format */
  disney_plus_creative_format?: string | null;
  /** Disney+ production company */
  disney_plus_production_company?: string | null;
  /** Disney+ production source */
  disney_plus_production_source?: string | null;
  /** Disney+ cast and crew */
  disney_plus_cast_and_crew?: string | null;
  /** Disney+ US rating */
  disney_plus_us_rating?: string | null;
  /** Disney+ season number */
  disney_plus_season_number?: string | null;
  /** Disney+ episode number */
  disney_plus_episode_number?: string | null;
  /** Disney+ series start date */
  disney_plus_series_start?: ISODate | null;
  /** Disney+ series end date */
  disney_plus_series_end?: ISODate | null;
  /** Disney+ smoking content flag */
  disney_plus_smoking?: boolean;
  /** Disney+ EIDR L1 */
  disney_plus_eidr_l1?: string | null;
  /** Disney+ EIDR L2 */
  disney_plus_eidr_l2?: string | null;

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
  /** MPM issue */
  mpm_issue?: string | null;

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

  // ---------------------------------------------------------------------------
  // Territory Rights
  // ---------------------------------------------------------------------------
  /** Territory rights */
  territory_rights?: TrackTerritoryRights[];

  // ---------------------------------------------------------------------------
  // Audio Files (when included)
  // ---------------------------------------------------------------------------
  /** Audio files */
  files?: TrackAudioFile[];
}

// =============================================================================
// Input Types for Create/Update
// =============================================================================

/** Input for creating a partner ID */
export interface CreateTrackPartnerIdInput {
  /** Partner name */
  name: string;
  /** Partner value */
  value: string;
}

/** Input for creating a rights holder */
export interface CreateRightsHolderInput {
  /** Rights holder name */
  rights_holder_name: string;
  /** Rights holder type */
  rights_holder_type: string;
  /** Rights share percentage */
  rights_share?: string | null;
  /** Rights use type */
  rights_use_type?: string | null;
  /** Territory for rights */
  territory?: string | null;
  /** Rights begin date */
  rights_begin_date?: ISODate | null;
  /** Rights expiration date */
  rights_expiration_date?: ISODate | null;
  /** Restrictions on rights */
  restrictions?: string[];
}

/** Input for creating union details */
export interface CreateUnionDetailsInput {
  /** Agreement type */
  agreement_type: string;
  /** AFM agreement details */
  afm_agreement?: string | null;
  /** SAG agreement details */
  sag_agreement?: string | null;
}

/**
 * Input for creating a track
 *
 * All fields except `title` are optional
 */
export interface CreateTrackInput {
  // Identification
  /** Track title (required) */
  title: string;
  /** Display title override */
  display_title?: string | null;
  /** Version title */
  version_title?: string | null;
  /** Version display title */
  version_display_title?: string | null;
  /** ISRC (protected key) */
  isrc?: string | null;
  /** Track type */
  track_type?: string;

  // Classification
  /** Primary genre */
  genre?: Genre | null;
  /** Sub-genre */
  sub_genre?: string | null;
  /** Music type */
  music_type?: string | null;
  /** DMG recording type */
  dmg_recording_type?: DmgRecordingType | null;
  /** Audio presentation format */
  audio_presentation?: string | null;
  /** Data track flag */
  data_track?: boolean;

  // Artists & Contributions
  /** Artist display name */
  artist_display_name?: string | null;
  /** Artist type */
  artist_type?: string | null;
  /** Name format */
  name_format?: string | null;
  /** Primary contributions */
  primary_contributions?: PrimaryContribution[];
  /** All contributions */
  contributions?: Contribution[];

  // Label
  /** Label name */
  label?: string | null;

  // Language
  /** Audio language */
  audio_language?: AudioLanguage | null;
  /** Metadata language */
  metadata_language?: MetadataLanguage | null;
  /** Metadata language country */
  metadata_language_country?: string | null;

  // Technical Details
  /** Duration */
  duration?: string | null;
  /** Preview in */
  preview_in?: string;
  /** Sample length */
  sample_length?: string;

  // Recording Details
  /** Primary recording location */
  primary_recording_location?: string | null;
  /** Recording location detail */
  recording_location_detail?: string | null;
  /** Other recording locations */
  other_recording_locations?: string[] | null;
  /** Mastering location detail */
  mastering_location_detail?: string | null;
  /** Mixing location detail */
  mixing_location_detail?: string | null;
  /** Recording end date year */
  recording_end_date_year?: number | null;
  /** Session type */
  session_type?: string | null;
  /** Session performance type */
  session_performance_type?: string | null;

  // Copyright Lines
  /** P-line year */
  pline_year?: number | null;
  /** P-line owner */
  pline_owner?: string | null;
  /** P-line license */
  pline_license?: string | null;
  /** C-line year */
  cline_year?: number | null;
  /** C-line owner */
  cline_owner?: string | null;
  /** C-line license */
  cline_license?: string | null;
  /** V-line */
  vline?: string | null;

  // Content & Notes
  /** Keywords/tags */
  keywords?: string | null;
  /** Notes */
  notes?: string | null;
  /** Misc label copy */
  misc_label_copy?: string | null;
  /** Parental advisory */
  parental_advisory?: ParentalAdvisory | null;

  // Works
  /** Work IDs to associate */
  work_ids?: OpenPlayId[];
  /** Works (for creating inline) */
  works?: TrackWork[];

  // Distribution
  /** Send to distributor */
  send_to_distributor?: boolean;

  // Rights & Restrictions
  /** Restricted use */
  restricted_use?: RestrictedUse | null;
  /** Restricted use notes */
  restricted_use_notes?: string | null;
  /** Rights holders */
  rights_holders?: CreateRightsHolderInput[];
  /** Made for market */
  made_for_market?: string | null;
  /** Contains AI-generated content */
  contains_ai?: boolean;
  /** Contains samples */
  contains_samples?: boolean;

  // Union & Legal
  /** Union details */
  union_details?: CreateUnionDetailsInput[];

  // Partner IDs
  /** Partner IDs */
  partner_ids?: CreateTrackPartnerIdInput[];

  // Disney+ Fields
  /** Disney+ program ID */
  disney_plus_program_id?: string | null;
  /** Disney+ radar ID */
  disney_plus_radar_id?: string | null;
  /** Disney+ type */
  disney_plus_type?: string | null;
  /** Disney+ genre */
  disney_plus_genre?: string | null;
  /** Disney+ creative format */
  disney_plus_creative_format?: string | null;
  /** Disney+ production company */
  disney_plus_production_company?: string | null;
  /** Disney+ production source */
  disney_plus_production_source?: string | null;
  /** Disney+ cast and crew */
  disney_plus_cast_and_crew?: string | null;
  /** Disney+ US rating */
  disney_plus_us_rating?: string | null;
  /** Disney+ season number */
  disney_plus_season_number?: string | null;
  /** Disney+ episode number */
  disney_plus_episode_number?: string | null;
  /** Disney+ series start */
  disney_plus_series_start?: ISODate | null;
  /** Disney+ series end */
  disney_plus_series_end?: ISODate | null;
  /** Disney+ smoking */
  disney_plus_smoking?: boolean;
  /** Disney+ EIDR L1 */
  disney_plus_eidr_l1?: string | null;
  /** Disney+ EIDR L2 */
  disney_plus_eidr_l2?: string | null;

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
  /** MPM issue */
  mpm_issue?: string | null;

  // Profit & Finance
  /** Profit by product */
  profit_by_product?: string | null;
  /** Profit by product code */
  profit_by_product_code?: string | null;
  /** Producer author */
  producer_author?: string | null;
  /** Producer share */
  producer_share?: string | null;

  // Territory Rights
  /** Territory rights */
  territory_rights?: TrackTerritoryRights[];
}

/** Input for updating a track */
export type UpdateTrackInput = Partial<CreateTrackInput>;
