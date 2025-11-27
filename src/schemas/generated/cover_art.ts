/**
 * CoverArt Zod Schemas
 * Auto-generated from OpenPlay API definitions
 * DO NOT EDIT MANUALLY
 */

import { z } from "zod";

/** Single CoverArt resource */
export const CoverArtSchema = z.object({
  /** The date and time (in UTC) this record was created in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  created_at: z.string().optional(),
  /** The date and time (in UTC) this record was marked as deleted in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  deleted_at: z.string().nullable().optional(),
  /** Send include_files=true to have the response include signed, temporary download URLs for all associated files (release cover art, track audio, etc) in the response. By default no file URLs will be included in the response. */
  include_files: z.boolean().optional(),
  /** A flag used to identify if an Art Resource contains explicit material. This will impact any Release associated with this Art Resource. 'Edited' represents the clean version. */
  parental_advisory: z.string().nullable().optional(),
  resource_number: z.string().nullable().optional(),
  title: z.string().nullable().optional(),
});
export type CoverArt = z.infer<typeof CoverArtSchema>;

/** CoverArt as returned in search results */
export const CoverArtListItemSchema = CoverArtSchema;
export type CoverArtListItem = CoverArt;

/** Paginated CoverArt response */
export const CoverArtResponseSchema = z.object({
  /** Array of CoverArt items */
  results: z.array(CoverArtSchema),
});
export type CoverArtResponse = z.infer<typeof CoverArtResponseSchema>;

/** Input for creating a CoverArt */
export const CreateCoverArtInputSchema = CoverArtSchema.partial();
export type CreateCoverArtInput = z.infer<typeof CreateCoverArtInputSchema>;

/** Input for updating a CoverArt */
export const UpdateCoverArtInputSchema = CoverArtSchema.partial();
export type UpdateCoverArtInput = z.infer<typeof UpdateCoverArtInputSchema>;
