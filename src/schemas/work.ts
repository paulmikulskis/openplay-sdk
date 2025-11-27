/**
 * Work schemas and types
 *
 * Re-exports from the auto-generated schemas.
 * All schemas are fully typed with proper TypeScript inference.
 */

export {
  // Main schema
  WorkSchema,
  type Work,
  // List item
  WorkListItemSchema,
  type WorkListItem,
  // Paginated response
  WorksResponseSchema,
  type WorksResponse,
  // Input schemas
  CreateWorkInputSchema,
  type CreateWorkInput,
  UpdateWorkInputSchema,
  type UpdateWorkInput,
} from "./generated/works";

// TrackWork is an alias for Work - used when referencing works from track context
export { WorkSchema as TrackWorkSchema } from "./generated/works";
export type { Work as TrackWork } from "./generated/works";
