/**
 * Publishers Zod Schemas
 * Auto-generated from OpenPlay API definitions
 * DO NOT EDIT MANUALLY
 */

import { z } from "zod";

/** Single Publisher resource */
export const PublisherSchema = z.object({
  /** Unique identifier */
  id: z.number().int(),
  /** The date and time (in UTC) this record was created in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  created_at: z.string().optional(),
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
export type Publisher = z.infer<typeof PublisherSchema>;

/** Publisher as returned in search results */
export const PublisherListItemSchema = PublisherSchema;
export type PublisherListItem = Publisher;

/** Paginated Publishers response */
export const PublishersResponseSchema = z.object({
  current_page: z.number().int(),
  first: z.string().nullable(),
  last: z.string().nullable(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  result_range: z.string(),
  total_results: z.number().int(),
  /** Array of Publisher items */
  results: z.array(PublisherSchema),
});
export type PublishersResponse = z.infer<typeof PublishersResponseSchema>;

/** Input for creating a Publisher */
export const CreatePublisherInputSchema = PublisherSchema.partial();
export type CreatePublisherInput = z.infer<typeof CreatePublisherInputSchema>;

/** Input for updating a Publisher */
export const UpdatePublisherInputSchema = PublisherSchema.partial();
export type UpdatePublisherInput = z.infer<typeof UpdatePublisherInputSchema>;
