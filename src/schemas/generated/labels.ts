/**
 * Labels Zod Schemas
 * Auto-generated from OpenPlay API definitions
 * DO NOT EDIT MANUALLY
 */

import { z } from "zod";

/** distribution_groups nested object */
export const LabelDistributionGroupsSchema = z.object({
  active: z.boolean().optional(),
  /** Unique ID of the record. The ID for each record is returned from the record's Search API, and appears in the browser URL when viewing the record in the application. */
  id: z.number().int(),
  name: z.string().optional(),
  /** Unique ID of the record. The ID for each record is returned from the record's Search API, and appears in the browser URL when viewing the record in the application. */
  regions: z.array(z.unknown()).optional(),
});
export type LabelDistributionGroups = z.infer<
  typeof LabelDistributionGroupsSchema
>;

/** distribution_groups_regions nested object */
export const LabelDistributionGroupsRegionsSchema = z.object({
  /** Unique ID of the record. The ID for each record is returned from the record's Search API, and appears in the browser URL when viewing the record in the application. */
  id: z.number().int(),
  name: z.string().optional(),
  territory_codes: z.array(z.unknown()).optional(),
});
export type LabelDistributionGroupsRegions = z.infer<
  typeof LabelDistributionGroupsRegionsSchema
>;

/** Single Label resource */
export const LabelSchema = z.object({
  /** Unique identifier */
  id: z.number().int(),
  /** The date and time (in UTC) this record was created in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  created_at: z.string().optional(),
  /** Unique ID of the record. The ID for each record is returned from the record's Search API, and appears in the browser URL when viewing the record in the application. */
  distribution_groups: z.array(LabelDistributionGroupsSchema).optional(),
  /** Send include_files=true to have the response include signed, temporary download URLs for all associated files (release cover art, track audio, etc) in the response. By default no file URLs will be included in the response. */
  include_files: z.boolean().optional(),
  name: z.string().optional(),
});
export type Label = z.infer<typeof LabelSchema>;

/** Label as returned in search results */
export const LabelListItemSchema = LabelSchema;
export type LabelListItem = Label;

/** Paginated Labels response */
export const LabelsResponseSchema = z.object({
  current_page: z.number().int(),
  first: z.string().nullable(),
  last: z.string().nullable(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  result_range: z.string(),
  total_results: z.number().int(),
  /** Array of Label items */
  results: z.array(LabelSchema),
});
export type LabelsResponse = z.infer<typeof LabelsResponseSchema>;

/** Input for creating a Label */
export const CreateLabelInputSchema = LabelSchema.partial();
export type CreateLabelInput = z.infer<typeof CreateLabelInputSchema>;

/** Input for updating a Label */
export const UpdateLabelInputSchema = LabelSchema.partial();
export type UpdateLabelInput = z.infer<typeof UpdateLabelInputSchema>;
