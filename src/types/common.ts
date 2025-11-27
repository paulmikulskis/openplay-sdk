/**
 * Common types used across the OpenPlay Music API
 */

import { DeletedFilterValues } from "../enums/constants";

/** Unique identifier for OpenPlay records */
export type OpenPlayId = number;

/** ISO 8601 date string (YYYY-MM-DD) */
export type ISODate = string;

/** Time string (HH:mm:ss) */
export type ISOTime = string;

/** ISO 8601 datetime string */
export type ISODateTime = string;

/** Pagination links returned in list responses */
export interface PaginationLinks {
  next: string | null;
  previous: string | null;
  first: string;
  last: string;
}

/** Generic paginated response wrapper */
export interface PaginatedResponse<T> {
  next: string | null;
  previous: string | null;
  first: string;
  last: string;
  current_page: number;
  total_results: number;
  result_range: string;
  results: T[];
}

/** Date range filter for search queries */
export interface DateRange {
  from?: ISODate;
  to?: ISODate;
}

/** Common search filter parameters */
export interface CommonSearchFilters {
  /** Search query string */
  q?: string;
  /** Filter by title */
  title?: string;
  /** Filter by creation date range */
  created_at?: DateRange;
  /** Filter by deleted status */
  deleted?: DeletedFilter;
}

/** Deleted filter options */
export type DeletedFilter = (typeof DeletedFilterValues)[number];

/** Base request options for all API calls */
export interface RequestOptions {
  /** Request timeout in milliseconds */
  timeout?: number;
  /** AbortSignal for request cancellation */
  signal?: AbortSignal;
}
