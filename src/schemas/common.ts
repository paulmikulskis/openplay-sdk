/**
 * Common schemas/types (doc-driven via generated)
 */

import { z } from "zod";
import { DeletedFilterValues } from "../enums/constants";

// Basic primitives used across schemas
export const OpenPlayIdSchema = z.number().int();
export type OpenPlayId = z.infer<typeof OpenPlayIdSchema>;

export const ISODateSchema = z.string();
export type ISODate = z.infer<typeof ISODateSchema>;

export const ISOTimeSchema = z.string();
export type ISOTime = z.infer<typeof ISOTimeSchema>;

export const ISODateTimeSchema = z.string();
export type ISODateTime = z.infer<typeof ISODateTimeSchema>;

// Pagination helper schemas (minimal, can be refined if needed)
export const PaginationInfoSchema = z.object({
  next: z.string().nullable().optional(),
  previous: z.string().nullable().optional(),
  first: z.string().nullable().optional(),
  last: z.string().nullable().optional(),
  current_page: z.number().int().optional(),
  total_results: z.number().int().optional(),
  result_range: z.string().nullable().optional(),
});
export type PaginationInfo = z.infer<typeof PaginationInfoSchema>;

export const DeletedFilterSchema = z.enum(DeletedFilterValues);
export type DeletedFilter = z.infer<typeof DeletedFilterSchema>;

export const DateRangeFilterSchema = z.object({
  from: ISODateSchema.optional(),
  to: ISODateSchema.optional(),
});

export const CommonSearchFiltersSchema = z.object({
  q: z.string().optional(),
  title: z.string().optional(),
  created_at: DateRangeFilterSchema.optional(),
  deleted: DeletedFilterSchema.optional(),
});
export type CommonSearchFilters = z.infer<typeof CommonSearchFiltersSchema>;

export function createPaginatedResponseSchema<T extends z.ZodTypeAny>(
  itemSchema: T,
) {
  return z.object({
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    last: z.string().nullable().optional(),
    first: z.string().nullable().optional(),
    current_page: z.number().int().optional(),
    total_results: z.number().int().optional(),
    result_range: z.string().nullable().optional(),
    results: z.array(itemSchema).optional(),
  });
}
