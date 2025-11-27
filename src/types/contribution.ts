/**
 * Contribution types for OpenPlay Music API
 * Represents artist/creator contributions to tracks and works
 */

import type { OpenPlayId } from "./common";
import type { ContributionRoyaltyBearingStatus } from "./enums";

/** Primary contribution (main artist) on a release or track */
export interface PrimaryContribution {
  /** Whether this is a featured artist */
  featured: boolean;
  /** Artist name */
  artist: string;
  /** Artist ID (for existing artists) */
  artist_id?: OpenPlayId;
}

/** Detailed contribution with role information */
export interface Contribution {
  /** Contribution role (e.g., 'Vocals', 'Producer') */
  role: string | null;
  /** Role type/subtype (e.g., 'Lead', 'Background') */
  type?: string | null;
  /** Artist name */
  artist?: string;
  /** Artist ID (for existing artists) */
  artist_id?: OpenPlayId;
  /** Whether this is a featured contribution */
  featured?: boolean;
  /** Royalty bearing status */
  royalty_bearing_status?: ContributionRoyaltyBearingStatus;
  /** Display name override */
  display_name?: string | null;
}

/** Work contribution (songwriter/composer) */
export interface WorkContribution {
  /** Contribution role (e.g., 'Composer', 'Lyricist') */
  role: string | null;
  /** Role type/subtype */
  type?: string | null;
  /** Contributor name */
  name?: string;
  /** Contributor ID (for existing records) */
  contributor_id?: OpenPlayId;
  /** Territory scope */
  territory?: string | null;
  /** Territory restrictions */
  restrictions?: string | null;
  /** Share percentage */
  share?: number | null;
  /** IPI name number */
  ipi_name_number?: string | null;
  /** Interested party */
  interested_party_id?: OpenPlayId | null;
}

/** Publisher contribution on a work */
export interface PublisherContribution {
  /** Publisher name */
  name?: string;
  /** Publisher ID (for existing publishers) */
  publisher_id?: OpenPlayId;
  /** Territory scope */
  territory?: string | null;
  /** Territory restrictions */
  restrictions?: string | null;
  /** Share percentage */
  share?: number | null;
  /** IPI name number */
  ipi_name_number?: string | null;
}
