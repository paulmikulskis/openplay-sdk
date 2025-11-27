/**
 * Art Resource schemas and types
 *
 * Re-exports from the auto-generated schemas.
 * All schemas are fully typed with proper TypeScript inference.
 */

import { z } from "zod";

export {
  // Main schema
  ResourceSchema as ArtResourceSchema,
  type Resource as ArtResource,
  // List item
  ResourceListItemSchema as ArtResourceListItemSchema,
  type ResourceListItem as ArtResourceListItem,
  // Paginated response
  ResourcesResponseSchema as ArtResourcesResponseSchema,
  type ResourcesResponse as ArtResourcesResponse,
  // Input schemas
  UpdateResourceInputSchema as UpdateArtResourceInputSchema,
  type UpdateResourceInput as UpdateArtResourceInput,
} from "./generated/resources";

// Art resource file schema placeholder
export const ArtResourceFileSchema = z.object({
  id: z.number().int().optional(),
  filename: z.string().optional(),
  content_type: z.string().optional(),
  size: z.number().int().optional(),
});
export type ArtResourceFile = z.infer<typeof ArtResourceFileSchema>;
