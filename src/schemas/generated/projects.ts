/**
 * Projects Zod Schemas
 * Auto-generated from OpenPlay API definitions
 * DO NOT EDIT MANUALLY
 */

import { z } from "zod";

/** Single Project resource */
export const ProjectSchema = z.object({
  /** Unique identifier */
  id: z.number().int(),
  /** The date and time (in UTC) this record was created in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  created_at: z.string().optional(),
  /** The date and time (in UTC) this record was marked as deleted in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) */
  deleted_at: z.string().nullable().optional(),
  /** Send include_files=true to have the response include signed, temporary download URLs for all associated files (release cover art, track audio, etc) in the response. By default no file URLs will be included in the response. */
  include_files: z.boolean().optional(),
  master_project_id: z.number().int().nullable().optional(),
  number: z.string().optional(),
  /** The Project Number */
  project_number: z.string().optional(),
  /** Type of the Project. Can be "project", or "master_project" */
  project_type: z.string().optional(),
  title: z.string().optional(),
});
export type Project = z.infer<typeof ProjectSchema>;

/** Project as returned in search results */
export const ProjectListItemSchema = ProjectSchema;
export type ProjectListItem = Project;

/** Paginated Projects response */
export const ProjectsResponseSchema = z.object({
  current_page: z.number().int(),
  first: z.string().nullable(),
  last: z.string().nullable(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  result_range: z.string(),
  total_results: z.number().int(),
  /** Array of Project items */
  results: z.array(ProjectSchema),
});
export type ProjectsResponse = z.infer<typeof ProjectsResponseSchema>;

/** Input for creating a Project */
export const CreateProjectInputSchema = ProjectSchema.partial();
export type CreateProjectInput = z.infer<typeof CreateProjectInputSchema>;

/** Input for updating a Project */
export const UpdateProjectInputSchema = ProjectSchema.partial();
export type UpdateProjectInput = z.infer<typeof UpdateProjectInputSchema>;
