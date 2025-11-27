/**
 * Pagination helpers for OpenPlay Music API
 */

import type { PaginatedResponse } from "../types";

/** Maximum records that can be paginated through */
export const MAX_PAGINATED_RECORDS = 10000;

/** Default page size */
export const DEFAULT_PAGE_SIZE = 50;

/** Maximum pages (10000 records / 50 per page) */
export const MAX_PAGES = 200;

/** Options for pagination */
export interface PaginateOptions {
  /** Starting page number (default: 1) */
  startPage?: number;
  /** Maximum pages to fetch (default: 200) */
  maxPages?: number;
  /** AbortSignal for cancellation */
  signal?: AbortSignal;
}

/**
 * Async generator for auto-pagination through API results
 *
 * @example
 * ```typescript
 * // Iterate through all releases
 * for await (const release of paginate(
 *   (page) => client.releases.search({ page })
 * )) {
 *   console.log(release.title)
 * }
 * ```
 */
export async function* paginate<T>(
  fetcher: (page: number) => Promise<PaginatedResponse<T>>,
  options: PaginateOptions = {},
): AsyncGenerator<T, void, unknown> {
  const { startPage = 1, maxPages = MAX_PAGES, signal } = options;

  let currentPage = startPage;
  let pagesFetched = 0;

  while (pagesFetched < maxPages) {
    // Check for cancellation
    if (signal?.aborted) {
      return;
    }

    const response = await fetcher(currentPage);

    // Yield each result
    for (const item of response.results) {
      if (signal?.aborted) {
        return;
      }
      yield item;
    }

    // Check if there are more pages
    if (!response.next) {
      return;
    }

    currentPage++;
    pagesFetched++;
  }
}

/**
 * Collect all paginated results into an array
 *
 * @example
 * ```typescript
 * const allReleases = await collectAll(
 *   paginate((page) => client.releases.search({ page }))
 * )
 * ```
 */
export async function collectAll<T>(
  generator: AsyncGenerator<T, void, unknown>,
): Promise<T[]> {
  const results: T[] = [];
  for await (const item of generator) {
    results.push(item);
  }
  return results;
}

/**
 * Create a paginated iterator that can be reused
 *
 * @example
 * ```typescript
 * const iterator = createPaginatedIterator(
 *   (page) => client.releases.search({ q: 'test', page })
 * )
 *
 * // Use as async iterator
 * for await (const release of iterator) {
 *   console.log(release.title)
 * }
 *
 * // Or collect all
 * const all = await iterator.toArray()
 * ```
 */
export function createPaginatedIterator<T>(
  fetcher: (page: number) => Promise<PaginatedResponse<T>>,
  options: PaginateOptions = {},
) {
  return {
    [Symbol.asyncIterator](): AsyncGenerator<T, void, unknown> {
      return paginate(fetcher, options);
    },

    async toArray(): Promise<T[]> {
      return collectAll(paginate(fetcher, options));
    },

    async first(): Promise<T | undefined> {
      for await (const item of paginate(fetcher, { ...options, maxPages: 1 })) {
        return item;
      }
      return undefined;
    },

    async take(count: number): Promise<T[]> {
      const results: T[] = [];
      for await (const item of paginate(fetcher, options)) {
        results.push(item);
        if (results.length >= count) {
          break;
        }
      }
      return results;
    },
  };
}

/**
 * Helper to extract page number from a pagination URL
 */
export function extractPageNumber(url: string | null): number | null {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const page = parsed.searchParams.get("page");
    return page ? parseInt(page, 10) : null;
  } catch {
    return null;
  }
}

/**
 * Calculate total pages from a paginated response
 */
export function calculateTotalPages(
  totalResults: number,
  pageSize: number = DEFAULT_PAGE_SIZE,
): number {
  return Math.ceil(totalResults / pageSize);
}
