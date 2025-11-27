/**
 * Resources Zod Schemas
 * Auto-generated from OpenPlay API definitions
 * DO NOT EDIT MANUALLY
 */

import { z } from "zod";

/** Single Resource resource */
export const ResourceSchema = z.object({
  /** Unique identifier */
  id: z.number().int(),
  /** The date and time (in UTC) this record was created in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  created_at: z.string().optional(),
  /** The date and time (in UTC) this record was marked as deleted in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  deleted_at: z.string().nullable().optional(),
  /** Send include_files=true to have the response include signed, temporary download URLs for all associated files (release cover art, track audio, etc) in the response. By default no file URLs will be included in the response. */
  include_files: z.boolean().optional(),
  name: z.string().optional(),
  /** A flag used to identify if an Art Resource contains explicit material. This will impact any Release associated with this Art Resource. 'Edited' represents the clean version. */
  parental_advisory: z.string().nullable().optional(),
  resource_number: z.string().nullable().optional(),
  text: z.string().nullable().optional(),
  title: z.string().nullable().optional(),
});
export type Resource = z.infer<typeof ResourceSchema>;

/** Resource as returned in search results */
export const ResourceListItemSchema = ResourceSchema;
export type ResourceListItem = Resource;

/** Paginated Resources response */
export const ResourcesResponseSchema = z.object({
  current_page: z.number().int(),
  first: z.string().nullable(),
  last: z.string().nullable(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  result_range: z.string(),
  total_results: z.number().int(),
  /** Array of Resource items */
  results: z.array(ResourceSchema),
});
export type ResourcesResponse = z.infer<typeof ResourcesResponseSchema>;

/** Input for creating a Resource */
export const CreateResourceInputSchema = ResourceSchema.partial();
export type CreateResourceInput = z.infer<typeof CreateResourceInputSchema>;

/** Input for updating a Resource */
export const UpdateResourceInputSchema = ResourceSchema.partial();
export type UpdateResourceInput = z.infer<typeof UpdateResourceInputSchema>;
