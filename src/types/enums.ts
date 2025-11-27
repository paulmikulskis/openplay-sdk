/**
 * Enum types for OpenPlay Music API
 * Generated from openplay-docs/definitions.json options
 */

import {
  AudioLanguageValues,
  ContributionRoleValues,
  ContributionRoyaltyBearingStatusValues,
  DmgRecordingTypeValues,
  DmgReleaseTypeValues,
  GenreValues,
  LanguageValues,
  MarketingTypeValues,
  ParentalAdvisoryValues,
  PublisherRestrictionsValues,
  PublisherTerritoryValues,
  ReleaseConfigurationValues,
  RestrictedUseValues,
} from "../enums/constants";

/** Release configuration types */
export type ReleaseConfiguration =
  (typeof ReleaseConfigurationValues)[number];

/** Audio/metadata language options */
export type Language = (typeof LanguageValues)[number];

/** Audio language with additional 'No linguistic content' option */
export type AudioLanguage = (typeof AudioLanguageValues)[number];

/** Metadata language (same as Language) */
export type MetadataLanguage = Language;

/** Top-level genre categories */
export type Genre = (typeof GenreValues)[number];

/** Parental advisory options */
export type ParentalAdvisory = (typeof ParentalAdvisoryValues)[number];

/** Marketing type options */
export type MarketingType = (typeof MarketingTypeValues)[number];

/** DMG release type options - exhaustive list from definitions.json */
export type DmgReleaseType = (typeof DmgReleaseTypeValues)[number];

/** DMG recording type options */
export type DmgRecordingType = (typeof DmgRecordingTypeValues)[number];

/** Restricted use options - exhaustive list from definitions.json */
export type RestrictedUse = (typeof RestrictedUseValues)[number];

/** Contribution role categories */
export type ContributionRoleCategory =
  (typeof ContributionRoleValues)[number];

/** Contribution royalty bearing status */
export type ContributionRoyaltyBearingStatus =
  (typeof ContributionRoyaltyBearingStatusValues)[number];

/** Publisher territory options */
export type PublisherTerritory =
  (typeof PublisherTerritoryValues)[number];

/** Publisher restrictions options */
export type PublisherRestrictions =
  (typeof PublisherRestrictionsValues)[number];

/** Work language options (same as Language) */
export type WorkLanguage = Language;
