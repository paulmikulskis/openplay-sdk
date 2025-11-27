/**
 * Artists Zod Schemas
 * Auto-generated from OpenPlay API definitions
 * DO NOT EDIT MANUALLY
 */

import { z } from "zod";

/** Single Artist resource */
export const ArtistSchema = z.object({
  /** Unique identifier */
  id: z.number().int(),
  /** The date and time (in UTC) this record was created in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  created_at: z.string().optional(),
  /** The date and time (in UTC) this record was marked as deleted in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  deleted_at: z.string().nullable().optional(),
  dmg_id: z.number().int().nullable().optional(),
  email: z.string().nullable().optional(),
  /** Send include_files=true to have the response include signed, temporary download URLs for all associated files (release cover art, track audio, etc) in the response. By default no file URLs will be included in the response. */
  include_files: z.boolean().optional(),
  /** IPI (formerly known as CAE) is a unique identifier for persons and entities involved in music publishing. */
  ipi_base_number: z.string().nullable().optional(),
  ipi_name_numbers: z.array(z.unknown()).optional(),
  name: z.string().optional(),
  rights_controlled: z.boolean().optional(),
  usa_license_indicator: z.string().nullable().optional(),
});
export type Artist = z.infer<typeof ArtistSchema>;

/** Artist as returned in search results */
export const ArtistListItemSchema = ArtistSchema;
export type ArtistListItem = Artist;

/** Paginated Artists response */
export const ArtistsResponseSchema = z.object({
  current_page: z.number().int(),
  first: z.string().nullable(),
  last: z.string().nullable(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  result_range: z.string(),
  total_results: z.number().int(),
  /** Array of Artist items */
  results: z.array(ArtistSchema),
});
export type ArtistsResponse = z.infer<typeof ArtistsResponseSchema>;

/** Input for creating a Artist */
export const CreateArtistInputSchema = ArtistSchema.partial();
export type CreateArtistInput = z.infer<typeof CreateArtistInputSchema>;

/** Input for updating a Artist */
export const UpdateArtistInputSchema = ArtistSchema.partial();
export type UpdateArtistInput = z.infer<typeof UpdateArtistInputSchema>;
