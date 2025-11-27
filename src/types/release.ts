/**
 * Release types for OpenPlay Music API
 * A Release represents an album or product containing tracks
 *
 * Generated from openplay-docs/definitions.json with ALL 102+ fields
 */

import type {
  CommonSearchFilters,
  ISODate,
  ISODateTime,
  ISOTime,
  OpenPlayId,
  PaginatedResponse,
} from "./common";
import type { Contribution, PrimaryContribution } from "./contribution";
import type {
  AudioLanguage,
  DmgReleaseType,
  Genre,
  MarketingType,
  MetadataLanguage,
  ParentalAdvisory,
  ReleaseConfiguration,
  RestrictedUse,
} from "./enums";
import type { TerritoryPricing, TerritoryRights } from "./territory";
import type { CreateTrackInput, Track } from "./track";

// =============================================================================
// Partner & Restriction Types
// =============================================================================

/** Partner ID mapping (e.g., for external system references) */
export interface PartnerId {
  /** Partner ID record ID */
  id: OpenPlayId;
  /** Partner name/identifier */
  name: string;
  /** Partner-specific value/ID */
  value: string;
}

/** Partner restriction */
export interface PartnerRestriction {
  /** Restriction ID */
  id: OpenPlayId;
  /** Partner name */
  partner: string;
  /** Restriction type */
  restriction_type: string;
  /** Restriction value */
  value?: string | null;
}

/** Partners object containing partner-specific data */
export interface Partners {
  /** Partner-specific IDs and values */
  [key: string]: unknown;
}

// =============================================================================
// Cover Art Types (nested in Release)
// =============================================================================

/** Cover art embedded in release response */
export interface ReleaseCoverArt {
  /** Cover art ID */
  id?: OpenPlayId;
  /** Cover art title */
  title?: string | null;
  /** Resource number */
  resource_number?: string | null;
  /** Parental advisory on cover */
  parental_advisory?: ParentalAdvisory | null;
  /** URL to cover art image */
  url?: string | null;
}

// =============================================================================
// Disc & Track Types (nested in Release)
// =============================================================================

/** Territory rights for a disc track */
export interface DiscTrackTerritoryRights {
  /** Region ID */
  region_id?: OpenPlayId | null;
  /** Whether track is sellable in territory */
  sellable?: boolean;
  /** Whether streaming is allowed */
  streaming?: boolean;
  /** Whether ad-supported streaming is allowed */
  ad_supported_streaming?: boolean;
  /** Whether download is allowed */
  download?: boolean;
  /** Legal status */
  legal?: boolean;
  /** User generated video rights */
  user_generated_video?: string | null;
  /** Pre-stream date for territory */
  prestream_date?: ISODate | null;
  /** Instant gratification date for territory */
  instant_grat_date?: ISODate | null;
}

/** Track within a disc */
export interface DiscTrack {
  /** Disc track record ID */
  id?: OpenPlayId | null;
  /** Track position/number on disc */
  number?: number | null;
  /** Side of disc (for vinyl) */
  side?: number | string | null;
  /** Global instant gratification date */
  global_instant_grat_date?: ISODate | null;
  /** Global pre-stream date */
  global_prestream_date?: ISODate | null;
  /** Territory-specific rights for this disc track */
  territory_rights?: DiscTrackTerritoryRights[];
  /** Track data (full track object or reference) */
  track: Track | CreateTrackInput | { id: OpenPlayId };
}

/** Disc within a release */
export interface Disc {
  /** Disc number */
  disc_number: number;
  /** Disc title */
  title?: string | null;
  /** Tracks on this disc */
  disc_tracks: DiscTrack[];
}

// =============================================================================
// Validation & Distribution Types
// =============================================================================

/** Distribution validation error */
export interface ValidationError {
  /** Field path with error */
  field: string;
  /** Error message */
  message: string;
  /** Error severity */
  severity?: "error" | "warning";
}

/** Validation result for distribution */
export interface ReleaseValidationResult {
  /** Whether release is valid for distribution */
  valid: boolean;
  /** Validation errors */
  errors: ValidationError[];
  /** Validation warnings */
  warnings?: ValidationError[];
}

/** Distribution submission result */
export interface DistributionResult {
  /** Whether distribution was accepted */
  success: boolean;
  /** Distribution job ID */
  job_id?: string;
  /** Error message if failed */
  error?: string;
}

// =============================================================================
// Search Types
// =============================================================================

/** Release search query parameters */
export interface ReleaseSearchParams extends CommonSearchFilters {
  /** Filter by UPC */
  upc?: string;
  /** Filter by project number */
  project_number?: string;
  /** Filter by label names */
  label?: string[];
  /** Filter by keywords */
  keywords?: string[];
  /** Filter by track IDs */
  track_id?: OpenPlayId[];
  /** Filter by work IDs */
  work_id?: OpenPlayId[];
  /** Filter by art resource/cover art IDs */
  resource_id?: OpenPlayId[];
  /** Filter by artist IDs */
  artist_id?: OpenPlayId[];
  /** Page number */
  page?: number;
}

/** Release list item (returned in search results) */
export interface ReleaseListItem {
  /** Unique ID */
  id: OpenPlayId;
  /** Release title */
  title: string;
  /** UPC/EAN code */
  upc?: string | null;
}

/** Release search response */
export type ReleaseSearchResponse = PaginatedResponse<ReleaseListItem>;

// =============================================================================
// Full Release Type - ALL 102+ Fields from definitions.json
// =============================================================================

/**
 * Full release record with ALL documented fields
 *
 * Fields organized by category for maintainability
 */
export interface Release {
  // ---------------------------------------------------------------------------
  // Identification
  // ---------------------------------------------------------------------------
  /** Unique ID */
  id: OpenPlayId;
  /** Release title (required) */
  title: string;
  /** Display title override */
  display_title?: string | null;
  /** Version title (e.g., 'Deluxe Edition') */
  version_title?: string | null;
  /** Version display title */
  version_display_title?: string | null;
  /** UPC/EAN code */
  upc?: string | null;
  /** Catalog number */
  catalog_number?: string | null;
  /** DMG system ID */
  dmg_id?: OpenPlayId | null;
  /** Project ID */
  project_id?: OpenPlayId | null;

  // ---------------------------------------------------------------------------
  // Configuration & Classification
  // ---------------------------------------------------------------------------
  /** Release configuration/format (Album, EP, Single, etc.) */
  configuration?: ReleaseConfiguration | null;
  /** DMG release type */
  dmg_release_type?: DmgReleaseType | null;
  /** Primary genre */
  genre?: Genre | null;
  /** Sub-genre */
  sub_genre?: string | null;
  /** Music type */
  music_type?: string | null;
  /** Compilation type */
  compilation_type?: string | null;
  /** Audio presentation format */
  audio_presentation?: string | null;
  /** Resolution type (HD content) */
  resolution_type?: string | null;
  /** Series name */
  series_name?: string | null;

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
  // Label & Licensing
  // ---------------------------------------------------------------------------
  /** Label name */
  label?: string | null;
  /** Display label */
  display_label?: string | null;
  /** License identifier */
  license?: string | null;
  /** License start date */
  license_start?: ISODate | null;
  /** License expiration date */
  license_expiration?: ISODate | null;
  /** Rights expiry rule */
  rights_expiry_rule?: string | null;
  /** Rights period */
  rights_period?: string | null;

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
  // Dates
  // ---------------------------------------------------------------------------
  /** Release date */
  release_date?: ISODate | null;
  /** Release time */
  release_time?: ISOTime | null;
  /** Original release date (for reissues) */
  original_release_date?: ISODate | null;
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
  // Content & Cover Art
  // ---------------------------------------------------------------------------
  /** Cover art ID */
  cover_art_id?: OpenPlayId | null;
  /** Embedded cover art object */
  cover_art?: ReleaseCoverArt | null;
  /** Discs containing tracks */
  discs?: Disc[];
  /** Keywords/tags */
  keywords?: string[] | null;
  /** Studio name (for MFiT) */
  studio?: string | null;
  /** Notes */
  notes?: string | null;
  /** Misc label copy */
  misc_label_copy?: string | null;
  /** Internal synopsis */
  internal_synopsis?: string | null;

  // ---------------------------------------------------------------------------
  // Territory Rights & Pricing
  // ---------------------------------------------------------------------------
  /** Territory rights */
  territory_rights?: TerritoryRights[];
  /** Territory pricing */
  territory_pricing?: TerritoryPricing[];
  /** Release price tier */
  release_price_tier?: string | null;
  /** Track price tier */
  track_price_tier?: string | null;

  // ---------------------------------------------------------------------------
  // Distribution & Status
  // ---------------------------------------------------------------------------
  /** Distribution status */
  distribution_status?: string | null;
  /** Distribution group */
  distribution_group?: string | null;
  /** Distribution notes */
  distribution_notes?: string | null;
  /** Send to distributor flag */
  send_to_distributor?: boolean;
  /** Financial ready flag */
  financial_ready?: boolean;
  /** Sent to financial apps flag */
  sent_to_financial_apps?: boolean;

  // ---------------------------------------------------------------------------
  // Rights & Restrictions
  // ---------------------------------------------------------------------------
  /** Lost rights flag */
  lost_rights?: boolean;
  /** Lost rights date */
  lost_rights_on?: ISODate | null;
  /** Lost rights reason */
  lost_rights_reason?: string | null;
  /** Parental advisory */
  parental_advisory?: ParentalAdvisory | null;
  /** Restricted use */
  restricted_use?: RestrictedUse | null;
  /** Restricted use notes */
  restricted_use_notes?: string | null;

  // ---------------------------------------------------------------------------
  // Boolean Flags
  // ---------------------------------------------------------------------------
  /** Promotional release flag */
  promotional?: boolean;
  /** Box set flag */
  box_set?: boolean;
  /** Indie exclusive flag */
  indie_exclusive?: boolean;
  /** Soundtrack flag */
  soundtrack?: boolean;

  // ---------------------------------------------------------------------------
  // Marketing
  // ---------------------------------------------------------------------------
  /** Marketing type */
  marketing_type?: MarketingType | null;
  /** Marketing short description */
  marketing_short_description?: string | null;
  /** Marketing medium description */
  marketing_medium_description?: string | null;
  /** Marketing long description */
  marketing_long_description?: string | null;
  /** Made for market */
  made_for_market?: string | null;

  // ---------------------------------------------------------------------------
  // Embargoes
  // ---------------------------------------------------------------------------
  /** Audio embargo date */
  audio_embargo?: ISODate | null;
  /** Cover art embargo date */
  cover_art_embargo?: ISODate | null;
  /** Product details embargo date */
  product_details_embargo?: ISODate | null;
  /** Track listing embargo date */
  track_listing_embargo?: ISODate | null;

  // ---------------------------------------------------------------------------
  // Partner IDs & Restrictions
  // ---------------------------------------------------------------------------
  /** Partner IDs (external system references) */
  partner_ids?: PartnerId[];
  /** Partner restrictions */
  partner_restrictions?: string | null;
  /** Partners object */
  partners?: Partners | null;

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
}

// =============================================================================
// Input Types for Create/Update
// =============================================================================

/** Input for creating a disc track */
export interface CreateDiscTrackInput {
  /** Track position on disc */
  number?: number;
  /** Side of disc */
  side?: number | string | null;
  /** Global instant grat date */
  global_instant_grat_date?: ISODate | null;
  /** Global prestream date */
  global_prestream_date?: ISODate | null;
  /** Territory rights */
  territory_rights?: DiscTrackTerritoryRights[];
  /** Track data - can be existing track ID or new track data */
  track: CreateTrackInput | { id: OpenPlayId };
}

/** Input for creating a disc */
export interface CreateDiscInput {
  /** Disc number */
  disc_number: number;
  /** Disc title */
  title?: string | null;
  /** Tracks on this disc */
  disc_tracks: CreateDiscTrackInput[];
}

/** Input for creating a partner ID */
export interface CreatePartnerIdInput {
  /** Partner name */
  name: string;
  /** Partner value */
  value: string;
}

/**
 * Input for creating a release
 *
 * All fields except `title` are optional
 */
export interface CreateReleaseInput {
  // Identification
  /** Release title (required) */
  title: string;
  /** Display title override */
  display_title?: string | null;
  /** Version title */
  version_title?: string | null;
  /** Version display title */
  version_display_title?: string | null;
  /** UPC/EAN code */
  upc?: string | null;
  /** Catalog number */
  catalog_number?: string | null;

  // Configuration & Classification
  /** Release configuration/format */
  configuration?: ReleaseConfiguration | null;
  /** DMG release type */
  dmg_release_type?: DmgReleaseType | null;
  /** Primary genre */
  genre?: Genre | null;
  /** Sub-genre */
  sub_genre?: string | null;
  /** Music type */
  music_type?: string | null;
  /** Compilation type */
  compilation_type?: string | null;
  /** Audio presentation format */
  audio_presentation?: string | null;
  /** Resolution type */
  resolution_type?: string | null;
  /** Series name */
  series_name?: string | null;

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

  // Label & Licensing
  /** Label name */
  label?: string | null;
  /** Display label */
  display_label?: string | null;
  /** License */
  license?: string | null;
  /** License start date */
  license_start?: ISODate | null;
  /** License expiration */
  license_expiration?: ISODate | null;
  /** Rights expiry rule */
  rights_expiry_rule?: string | null;
  /** Rights period */
  rights_period?: string | null;

  // Language
  /** Audio language */
  audio_language?: AudioLanguage | null;
  /** Metadata language */
  metadata_language?: MetadataLanguage | null;
  /** Metadata language country */
  metadata_language_country?: string | null;

  // Dates
  /** Release date */
  release_date?: ISODate | null;
  /** Release time */
  release_time?: ISOTime | null;
  /** Original release date */
  original_release_date?: ISODate | null;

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

  // Content & Cover Art
  /** Cover art ID */
  cover_art_id?: OpenPlayId | null;
  /** Discs containing tracks */
  discs?: CreateDiscInput[];
  /** Keywords/tags */
  keywords?: string[] | null;
  /** Studio name */
  studio?: string | null;
  /** Notes */
  notes?: string | null;
  /** Misc label copy */
  misc_label_copy?: string | null;
  /** Internal synopsis */
  internal_synopsis?: string | null;

  // Territory Rights
  /** Territory rights */
  territory_rights?: TerritoryRights[];
  /** Release price tier */
  release_price_tier?: string | null;
  /** Track price tier */
  track_price_tier?: string | null;

  // Distribution
  /** Distribution group */
  distribution_group?: string | null;
  /** Distribution notes */
  distribution_notes?: string | null;
  /** Send to distributor */
  send_to_distributor?: boolean;

  // Rights & Restrictions
  /** Parental advisory */
  parental_advisory?: ParentalAdvisory | null;
  /** Restricted use */
  restricted_use?: RestrictedUse | null;
  /** Restricted use notes */
  restricted_use_notes?: string | null;

  // Boolean Flags
  /** Promotional release */
  promotional?: boolean;
  /** Box set */
  box_set?: boolean;
  /** Indie exclusive */
  indie_exclusive?: boolean;
  /** Soundtrack */
  soundtrack?: boolean;

  // Marketing
  /** Marketing type */
  marketing_type?: MarketingType | null;
  /** Marketing short description */
  marketing_short_description?: string | null;
  /** Marketing medium description */
  marketing_medium_description?: string | null;
  /** Marketing long description */
  marketing_long_description?: string | null;
  /** Made for market */
  made_for_market?: string | null;

  // Embargoes
  /** Audio embargo date */
  audio_embargo?: ISODate | null;
  /** Cover art embargo date */
  cover_art_embargo?: ISODate | null;
  /** Product details embargo date */
  product_details_embargo?: ISODate | null;
  /** Track listing embargo date */
  track_listing_embargo?: ISODate | null;

  // Partner IDs
  /** Partner IDs */
  partner_ids?: CreatePartnerIdInput[];
  /** Partner restrictions */
  partner_restrictions?: string | null;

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
}

/** Input for updating a release */
export type UpdateReleaseInput = Partial<CreateReleaseInput>;
