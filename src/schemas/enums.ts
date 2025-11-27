/**
 * Enum Zod schemas for OpenPlay Music API
 *
 * These schemas use z.enum() with literal values for proper type inference.
 * Values are derived from openplay-docs/definitions.json options and shared
 * via src/enums/constants.ts to avoid duplication.
 */
import { z } from "zod";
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
  ReleaseConfigurationValues,
  RestrictedUseValues,
} from "../enums/constants";

/** Release configuration types */
export const ReleaseConfigurationSchema = z.enum(ReleaseConfigurationValues);
export type ReleaseConfiguration = z.infer<typeof ReleaseConfigurationSchema>;

/** Base language options */
export const LanguageSchema = z.enum(LanguageValues);
export type Language = z.infer<typeof LanguageSchema>;

/** Audio language with additional 'No linguistic content' option */
export const AudioLanguageSchema = z.enum(AudioLanguageValues);
export type AudioLanguage = z.infer<typeof AudioLanguageSchema>;

/** Metadata language (same as Language) */
export const MetadataLanguageSchema = LanguageSchema;
export type MetadataLanguage = z.infer<typeof MetadataLanguageSchema>;

/** Work language (same as Language) */
export const WorkLanguageSchema = LanguageSchema;
export type WorkLanguage = z.infer<typeof WorkLanguageSchema>;

/** Top-level genre categories */
export const GenreSchema = z.enum(GenreValues);
export type Genre = z.infer<typeof GenreSchema>;

/** Marketing type options */
export const MarketingTypeSchema = z.enum(MarketingTypeValues);
export type MarketingType = z.infer<typeof MarketingTypeSchema>;

/** Parental advisory options */
export const ParentalAdvisorySchema = z.enum(ParentalAdvisoryValues);
export type ParentalAdvisory = z.infer<typeof ParentalAdvisorySchema>;

/** Restricted use options */
export const RestrictedUseSchema = z.enum(RestrictedUseValues);
export type RestrictedUse = z.infer<typeof RestrictedUseSchema>;

/** DMG release type options */
export const DmgReleaseTypeSchema = z.enum(DmgReleaseTypeValues);
export type DmgReleaseType = z.infer<typeof DmgReleaseTypeSchema>;

/** DMG recording type options */
export const DmgRecordingTypeSchema = z.enum(DmgRecordingTypeValues);
export type DmgRecordingType = z.infer<typeof DmgRecordingTypeSchema>;

/** Contribution role categories */
export const ContributionRoleSchema = z.enum(ContributionRoleValues);
export type ContributionRole = z.infer<typeof ContributionRoleSchema>;

/** Contribution royalty bearing status */
export const RoyaltyBearingStatusSchema = z.enum(
  ContributionRoyaltyBearingStatusValues,
);
export type RoyaltyBearingStatus = z.infer<typeof RoyaltyBearingStatusSchema>;
