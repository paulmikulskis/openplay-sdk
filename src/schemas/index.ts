/**
 * OpenPlay Music API Zod Schemas
 *
 * Runtime validation schemas for API request/response data.
 * All schemas are fully typed with proper TypeScript inference.
 *
 * @example
 * ```typescript
 * import { ReleaseSchema, CreateReleaseInputSchema } from 'openplay-sdk/schemas'
 *
 * // Validate input data
 * const input = CreateReleaseInputSchema.parse(formData)
 *
 * // Validate API response - full type inference
 * const release = ReleaseSchema.parse(apiResponse)
 * console.log(release.title) // TypeScript knows this is string | undefined
 * ```
 */

// Common schemas
export {
  CommonSearchFiltersSchema,
  type CommonSearchFilters,
  DateRangeFilterSchema,
  DeletedFilterSchema,
  type DeletedFilter,
  ISODateSchema,
  type ISODate,
  ISODateTimeSchema,
  type ISODateTime,
  ISOTimeSchema,
  type ISOTime,
  OpenPlayIdSchema,
  type OpenPlayId,
  PaginationInfoSchema,
  type PaginationInfo,
  createPaginatedResponseSchema,
} from "./common";

// Enum schemas
export {
  AudioLanguageSchema,
  type AudioLanguage,
  ContributionRoleSchema,
  DmgRecordingTypeSchema,
  type DmgRecordingType,
  DmgReleaseTypeSchema,
  type DmgReleaseType,
  GenreSchema,
  type Genre,
  LanguageSchema,
  type Language,
  MarketingTypeSchema,
  type MarketingType,
  MetadataLanguageSchema,
  type MetadataLanguage,
  ParentalAdvisorySchema,
  type ParentalAdvisory,
  ReleaseConfigurationSchema,
  type ReleaseConfiguration,
  RestrictedUseSchema,
  type RestrictedUse,
  RoyaltyBearingStatusSchema,
  type RoyaltyBearingStatus,
  WorkLanguageSchema,
  type WorkLanguage,
} from "./enums";

// Release schemas
export {
  CreateReleaseInputSchema,
  type CreateReleaseInput,
  ReleaseContributionsSchema,
  type ReleaseContributions,
  ReleaseCoverArtSchema,
  type ReleaseCoverArt,
  ReleaseDiscsSchema,
  type ReleaseDiscs,
  ReleaseListItemSchema,
  type ReleaseListItem,
  ReleasePartnerIdsSchema,
  type ReleasePartnerIds,
  ReleaseSchema,
  type Release,
  ReleasesResponseSchema,
  type ReleasesResponse,
  ReleaseTerritoryRightsSchema,
  type ReleaseTerritoryRights,
  UpdateReleaseInputSchema,
  type UpdateReleaseInput,
} from "./release";

// Track schemas
export {
  CreateTrackInputSchema,
  type CreateTrackInput,
  TrackListItemSchema,
  type TrackListItem,
  TrackSchema,
  type Track,
  TracksResponseSchema,
  type TracksResponse,
  UpdateTrackInputSchema,
  type UpdateTrackInput,
} from "./track";

// Work schemas
export {
  CreateWorkInputSchema,
  type CreateWorkInput,
  TrackWorkSchema,
  type TrackWork,
  UpdateWorkInputSchema,
  type UpdateWorkInput,
  WorkListItemSchema,
  type WorkListItem,
  WorkSchema,
  type Work,
  WorksResponseSchema,
  type WorksResponse,
} from "./work";

// Artist schemas
export {
  ArtistListItemSchema,
  type ArtistListItem,
  ArtistSchema,
  type Artist,
  ArtistsResponseSchema,
  type ArtistsResponse,
  CreateArtistInputSchema,
  type CreateArtistInput,
  UpdateArtistInputSchema,
  type UpdateArtistInput,
} from "./artist";

// Publisher schemas
export {
  CreatePublisherInputSchema,
  type CreatePublisherInput,
  PublisherListItemSchema,
  type PublisherListItem,
  PublisherSchema,
  type Publisher,
  PublishersResponseSchema,
  type PublishersResponse,
  UpdatePublisherInputSchema,
  type UpdatePublisherInput,
} from "./publisher";

// Label schemas
export {
  CreateLabelInputSchema,
  type CreateLabelInput,
  LabelListItemSchema,
  type LabelListItem,
  LabelSchema,
  type Label,
  LabelsResponseSchema,
  type LabelsResponse,
  UpdateLabelInputSchema,
  type UpdateLabelInput,
} from "./label";

// Cover Art schemas
export {
  CoverArtFileSchema,
  type CoverArtFile,
  CoverArtListItemSchema,
  type CoverArtListItem,
  CoverArtResponseSchema,
  type CoverArtResponse,
  CoverArtSchema,
  type CoverArt,
  CreateCoverArtInputSchema,
  type CreateCoverArtInput,
  PresignedUrlResponseSchema,
  type PresignedUrlResponse,
  UpdateCoverArtInputSchema,
  type UpdateCoverArtInput,
} from "./cover-art";

// Art Resource schemas
export {
  ArtResourceFileSchema,
  type ArtResourceFile,
  ArtResourceListItemSchema,
  type ArtResourceListItem,
  ArtResourceSchema,
  type ArtResource,
  ArtResourcesResponseSchema,
  type ArtResourcesResponse,
  UpdateArtResourceInputSchema,
  type UpdateArtResourceInput,
} from "./art-resource";

// Project schemas
export {
  CreateProjectInputSchema,
  type CreateProjectInput,
  ProjectListItemSchema,
  type ProjectListItem,
  ProjectSchema,
  type Project,
  ProjectsResponseSchema,
  type ProjectsResponse,
  UpdateProjectInputSchema,
  type UpdateProjectInput,
} from "./project";
