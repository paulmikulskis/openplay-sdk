/**
 * Cover Art schemas and types
 *
 * Re-exports from the auto-generated schemas.
 * All schemas are fully typed with proper TypeScript inference.
 */

import { z } from "zod";

export {
  // Main schema
  CoverArtSchema,
  type CoverArt,
  // List item
  CoverArtListItemSchema,
  type CoverArtListItem,
  // Paginated response
  CoverArtResponseSchema,
  type CoverArtResponse,
  // Input schemas
  CreateCoverArtInputSchema,
  type CreateCoverArtInput,
  UpdateCoverArtInputSchema,
  type UpdateCoverArtInput,
} from "./generated/cover_art";

// Presigned URL response (not in generated schemas)
export const PresignedUrlResponseSchema = z.object({
  url: z.string(),
  expires_at: z.string().optional(),
});
export type PresignedUrlResponse = z.infer<typeof PresignedUrlResponseSchema>;

// Cover art file schema placeholder
export const CoverArtFileSchema = z.object({
  id: z.number().int().optional(),
  filename: z.string().optional(),
  content_type: z.string().optional(),
  size: z.number().int().optional(),
});
export type CoverArtFile = z.infer<typeof CoverArtFileSchema>;
