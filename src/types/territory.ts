/**
 * Territory rights types for OpenPlay Music API
 * Represents distribution and licensing territories
 */

import type { ISODate, OpenPlayId } from "./common";

/** Default track territory rights within a release territory */
export interface DefaultTrackTerritoryRights {
  /** Whether legal for distribution */
  legal?: boolean;
  /** Pre-stream date */
  prestream_date?: ISODate | null;
  /** Instant gratification date */
  instant_grat_date?: ISODate | null;
  /** Whether sellable */
  sellable?: boolean;
  /** Whether downloadable */
  download?: boolean;
  /** Whether streaming is allowed */
  streaming?: boolean;
  /** Whether ad-supported streaming is allowed */
  ad_supported_streaming?: boolean;
  /** Pre-order preview start seconds */
  preorder_preview_start_seconds?: number | null;
  /** Pre-order preview duration seconds */
  preorder_preview_duration_seconds?: number | null;
}

/** Territory rights configuration for a release */
export interface TerritoryRights {
  /** Region/territory ID */
  region_id: OpenPlayId;
  /** Whether legal for distribution in this territory */
  legal?: boolean;
  /** Release date in this territory */
  release_date?: ISODate | null;
  /** Pre-order date in this territory */
  preorder_date?: ISODate | null;
  /** Whether this is a distribution territory */
  distribution_territory?: boolean;
  /** Default track rights for this territory */
  default_track_territory_rights?: DefaultTrackTerritoryRights;
}

/** Track-specific territory rights */
export interface TrackTerritoryRights {
  /** Region/territory ID */
  region_id: OpenPlayId;
  /** Whether legal for distribution */
  legal?: boolean;
  /** Pre-stream date */
  prestream_date?: ISODate | null;
  /** Instant gratification date */
  instant_grat_date?: ISODate | null;
  /** Whether sellable */
  sellable?: boolean;
  /** Whether downloadable */
  download?: boolean;
  /** Whether streaming is allowed */
  streaming?: boolean;
  /** Whether ad-supported streaming is allowed */
  ad_supported_streaming?: boolean;
}

/** Pricing information for a territory */
export interface TerritoryPricing {
  /** Region/territory ID */
  region_id: OpenPlayId;
  /** Price tier or amount */
  price_tier?: string | null;
  /** Currency code */
  currency?: string | null;
  /** Wholesale price */
  wholesale_price?: number | null;
  /** Retail price */
  retail_price?: number | null;
}
