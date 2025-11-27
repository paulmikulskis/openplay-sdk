/**
 * Bulk job types for OpenPlay Music API
 */

import type { OpenPlayId } from "./common";

/** Bulk job status */
export type BulkJobStatusValue =
  | "pending"
  | "processing"
  | "completed"
  | "failed";

/** Bulk job status response */
export interface BulkJobStatus {
  /** Current job status */
  status: BulkJobStatusValue;
  /** Progress percentage (0-100) */
  progress?: number;
  /** Error message if failed */
  error?: string;
  /** Job ID for tracking */
  job_id?: string;
  /** Timestamp when job was created */
  created_at?: string;
  /** Timestamp when job was last updated */
  updated_at?: string;
}

/** Individual error in bulk job results */
export interface BulkJobError {
  /** Record ID that failed */
  id: OpenPlayId;
  /** Error message */
  error: string;
  /** Error code */
  code?: string;
}

/** Bulk job result with data */
export interface BulkJobResult<T> {
  /** Final job status */
  status: "completed" | "failed";
  /** Successfully processed records */
  results?: T[];
  /** Errors for failed records */
  errors?: BulkJobError[];
  /** Total number of records processed */
  total?: number;
  /** Number of successful records */
  success_count?: number;
  /** Number of failed records */
  error_count?: number;
}
