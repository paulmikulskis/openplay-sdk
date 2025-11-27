/**
 * Release schemas and types
 *
 * Re-exports from the auto-generated schemas.
 * All schemas are fully typed with proper TypeScript inference.
 */

export {
  // Main schema
  ReleaseSchema,
  type Release,
  // List item (alias for consistency)
  ReleaseListItemSchema,
  type ReleaseListItem,
  // Paginated response
  ReleasesResponseSchema,
  type ReleasesResponse,
  // Input schemas
  CreateReleaseInputSchema,
  type CreateReleaseInput,
  UpdateReleaseInputSchema,
  type UpdateReleaseInput,
  // Nested schemas
  ReleaseContributionsSchema,
  type ReleaseContributions,
  ReleaseCoverArtSchema,
  type ReleaseCoverArt,
  ReleaseDiscsSchema,
  type ReleaseDiscs,
  ReleasePartnerIdsSchema,
  type ReleasePartnerIds,
  ReleaseTerritoryRightsSchema,
  type ReleaseTerritoryRights,
} from "./generated/releases";
