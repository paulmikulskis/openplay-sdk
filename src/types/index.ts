/**
 * OpenPlay Music API Types
 *
 * Type-only exports for the OpenPlay Music API.
 * These have no runtime dependencies.
 */

// Common types
export type {
  CommonSearchFilters,
  DateRange,
  DeletedFilter,
  ISODate,
  ISODateTime,
  ISOTime,
  OpenPlayId,
  PaginatedResponse,
  PaginationLinks,
  RequestOptions,
} from "./common";

// Enum types
export type {
  AudioLanguage,
  ContributionRoleCategory,
  ContributionRoyaltyBearingStatus,
  DmgRecordingType,
  DmgReleaseType,
  Genre,
  Language,
  MarketingType,
  MetadataLanguage,
  ParentalAdvisory,
  PublisherRestrictions,
  PublisherTerritory,
  ReleaseConfiguration,
  RestrictedUse,
  WorkLanguage,
} from "./enums";

// Contribution types
export type {
  Contribution,
  PrimaryContribution,
  PublisherContribution,
  WorkContribution,
} from "./contribution";

// Territory types
export type {
  DefaultTrackTerritoryRights,
  TerritoryPricing,
  TerritoryRights,
  TrackTerritoryRights,
} from "./territory";

// Artist types
export type {
  Artist,
  ArtistListItem,
  ArtistSearchParams,
  ArtistSearchResponse,
  CreateArtistInput,
  UpdateArtistInput,
} from "./artist";

// Publisher types
export type {
  CreatePublisherInput,
  Publisher,
  PublisherListItem,
  PublisherSearchParams,
  PublisherSearchResponse,
  UpdatePublisherInput,
} from "./publisher";

// Label types
export type {
  CreateLabelInput,
  Label,
  LabelListItem,
  LabelSearchParams,
  LabelSearchResponse,
  UpdateLabelInput,
} from "./label";

// Work types
export type {
  CreateWorkInput,
  TrackWork,
  UpdateWorkInput,
  Work,
  WorkListItem,
  WorkSearchParams,
  WorkSearchResponse,
} from "./work";

// Track types
export type {
  CreateTrackInput,
  Track,
  TrackAudioFile,
  TrackListItem,
  TrackSearchParams,
  TrackSearchResponse,
  UpdateTrackInput,
} from "./track";

// Cover Art types
export type {
  CoverArt,
  CoverArtFile,
  CreateCoverArtInput,
  PresignedUrlResponse,
  UpdateCoverArtInput,
} from "./cover-art";

// Art Resource types
export type {
  ArtResource,
  ArtResourceFile,
  ArtResourceListItem,
  ArtResourceSearchParams,
  ArtResourceSearchResponse,
  UpdateArtResourceInput,
} from "./art-resource";

// Project types
export type {
  CreateProjectInput,
  Project,
  ProjectListItem,
  ProjectSearchParams,
  ProjectSearchResponse,
  UpdateProjectInput,
} from "./project";

// Release types
export type {
  CreateDiscInput,
  CreateDiscTrackInput,
  CreateReleaseInput,
  Disc,
  DiscTrack,
  DistributionResult,
  Release,
  ReleaseListItem,
  ReleaseSearchParams,
  ReleaseSearchResponse,
  ReleaseValidationResult,
  UpdateReleaseInput,
  ValidationError,
} from "./release";

// Bulk job types
export type {
  BulkJobError,
  BulkJobResult,
  BulkJobStatus,
  BulkJobStatusValue,
} from "./bulk";
