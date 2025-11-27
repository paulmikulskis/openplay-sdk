/**
 * Bulk job helpers for OpenPlay Music API
 */

import type { BulkJobResult, BulkJobStatus } from "../types";

/** Default poll interval in milliseconds */
export const DEFAULT_POLL_INTERVAL = 2000;

/** Default maximum wait time in milliseconds (5 minutes) */
export const DEFAULT_MAX_WAIT = 300000;

/** Options for bulk job polling */
export interface BulkJobOptions {
  /** Interval between status polls in milliseconds (default: 2000) */
  pollIntervalMs?: number;
  /** Maximum time to wait for completion in milliseconds (default: 300000) */
  maxWaitMs?: number;
  /** Callback for progress updates */
  onProgress?: (status: BulkJobStatus) => void;
  /** AbortSignal for cancellation */
  signal?: AbortSignal;
}

/**
 * Error thrown when bulk job times out
 */
export class BulkJobTimeoutError extends Error {
  readonly name = "BulkJobTimeoutError";

  constructor(
    message: string,
    public readonly lastStatus?: BulkJobStatus,
  ) {
    super(message);
  }
}

/**
 * Error thrown when bulk job fails
 */
export class BulkJobFailedError extends Error {
  readonly name = "BulkJobFailedError";

  constructor(
    message: string,
    public readonly status: BulkJobStatus,
  ) {
    super(message);
  }
}

/**
 * Sleep for a specified duration, respecting abort signal
 */
async function sleepWithSignal(
  ms: number,
  signal?: AbortSignal,
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new Error("Aborted"));
      return;
    }

    const timeout = setTimeout(resolve, ms);

    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timeout);
        reject(new Error("Aborted"));
      },
      { once: true },
    );
  });
}

/**
 * Submit a bulk job and poll until completion
 *
 * @example
 * ```typescript
 * const result = await submitAndWait(
 *   () => client.releases.submitBulkJob(),
 *   () => client.releases.getBulkJobStatus(),
 *   {
 *     onProgress: (status) => console.log(`Progress: ${status.progress}%`)
 *   }
 * )
 * ```
 */
export async function submitAndWait<T>(
  submit: () => Promise<BulkJobStatus>,
  poll: () => Promise<BulkJobResult<T>>,
  options: BulkJobOptions = {},
): Promise<BulkJobResult<T>> {
  const {
    pollIntervalMs = DEFAULT_POLL_INTERVAL,
    maxWaitMs = DEFAULT_MAX_WAIT,
    onProgress,
    signal,
  } = options;

  // Submit the bulk job
  const initialStatus = await submit();
  onProgress?.(initialStatus);

  // If already completed, return early
  if (
    initialStatus.status === "completed" ||
    initialStatus.status === "failed"
  ) {
    return poll();
  }

  const startTime = Date.now();
  let lastStatus = initialStatus;

  // Poll until completion or timeout
  while (true) {
    // Check for cancellation
    if (signal?.aborted) {
      throw new Error("Bulk job cancelled");
    }

    // Check for timeout
    if (Date.now() - startTime > maxWaitMs) {
      throw new BulkJobTimeoutError(
        `Bulk job timed out after ${maxWaitMs}ms`,
        lastStatus,
      );
    }

    // Wait before polling
    await sleepWithSignal(pollIntervalMs, signal);

    // Get current status
    const result = await poll();

    // Update progress
    if (result.status !== lastStatus.status) {
      lastStatus = { status: result.status };
      onProgress?.(lastStatus);
    }

    // Check if completed
    if (result.status === "completed") {
      return result;
    }

    // Check if failed
    if (result.status === "failed") {
      throw new BulkJobFailedError("Bulk job failed", {
        status: "failed",
        error: "Job processing failed",
      });
    }
  }
}

/**
 * Poll a bulk job until completion without submitting
 *
 * Useful when you've already submitted a job and want to resume polling.
 *
 * @example
 * ```typescript
 * const result = await pollUntilComplete(
 *   () => client.releases.getBulkJobStatus(),
 *   { maxWaitMs: 60000 }
 * )
 * ```
 */
export async function pollUntilComplete<T>(
  poll: () => Promise<BulkJobResult<T>>,
  options: BulkJobOptions = {},
): Promise<BulkJobResult<T>> {
  const {
    pollIntervalMs = DEFAULT_POLL_INTERVAL,
    maxWaitMs = DEFAULT_MAX_WAIT,
    onProgress,
    signal,
  } = options;

  const startTime = Date.now();

  while (true) {
    // Check for cancellation
    if (signal?.aborted) {
      throw new Error("Bulk job polling cancelled");
    }

    // Check for timeout
    if (Date.now() - startTime > maxWaitMs) {
      throw new BulkJobTimeoutError(`Polling timed out after ${maxWaitMs}ms`);
    }

    // Get current status
    const result = await poll();

    // Report progress
    onProgress?.({ status: result.status });

    // Check if completed
    if (result.status === "completed") {
      return result;
    }

    // Check if failed
    if (result.status === "failed") {
      throw new BulkJobFailedError("Bulk job failed", {
        status: "failed",
        error: result.errors?.[0]?.error ?? "Job processing failed",
      });
    }

    // Wait before next poll
    await sleepWithSignal(pollIntervalMs, signal);
  }
}
