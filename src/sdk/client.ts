import type { HttpClientConfig } from "./http";
import { HttpClient } from "./http";
import {
  ArtistsService,
  ArtResourcesService,
  CoverArtService,
  LabelsService,
  ProjectsService,
  PublishersService,
  ReleasesService,
  TracksService,
  WorksService,
} from "./services";

/**
 * OpenPlay Client Factory
 *
 * Main entry point for creating an OpenPlay API client instance.
 */

/** OpenPlay client configuration */
export interface OpenPlayClientConfig {
  /** API Key ID (from OpenPlay Connect dashboard) */
  apiKeyId: string;
  /** API Secret Key (from OpenPlay Connect dashboard) */
  apiSecretKey: string;
  /** Base URL (default: https://api.openplay.io) */
  baseUrl?: string;
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
  /** Maximum retry attempts for failed requests (default: 3) */
  maxRetries?: number;
}

/** OpenPlay API Client */
export interface OpenPlayClient {
  /** Artists resource */
  readonly artists: ArtistsService;
  /** Art Resources resource */
  readonly artResources: ArtResourcesService;
  /** Cover Art resource */
  readonly coverArt: CoverArtService;
  /** Labels resource */
  readonly labels: LabelsService;
  /** Projects resource */
  readonly projects: ProjectsService;
  /** Publishers resource */
  readonly publishers: PublishersService;
  /** Releases resource */
  readonly releases: ReleasesService;
  /** Tracks resource */
  readonly tracks: TracksService;
  /** Works resource */
  readonly works: WorksService;
  /** Underlying HTTP client for custom requests */
  readonly http: HttpClient;
}

/**
 * Create an OpenPlay API client
 *
 * @example
 * ```typescript
 * import { createClient } from 'openplay-sdk/sdk'
 *
 * const client = createClient({
 *   apiKeyId: process.env.OPENPLAY_API_KEY_ID!,
 *   apiSecretKey: process.env.OPENPLAY_API_SECRET_KEY!,
 * })
 *
 * // Search releases
 * const releases = await client.releases.search({ q: 'album name' })
 *
 * // Create an artist
 * const artist = await client.artists.create({ name: 'New Artist' })
 *
 * // Upload a track
 * const track = await client.tracks.create({
 *   title: 'My Song',
 *   isrc: 'USRC12345678',
 * })
 * await client.tracks.uploadAudio(track.id, audioFile, 'song.wav')
 *
 * // Auto-paginate through all results
 * for await (const artist of client.artists.searchAll()) {
 *   console.log(artist.name)
 * }
 *
 * // Or collect all at once
 * const allArtists = await client.artists.searchAll().toArray()
 * ```
 */
export function createClient(config: OpenPlayClientConfig): OpenPlayClient {
  const httpConfig: HttpClientConfig = {
    baseUrl: config.baseUrl ?? "https://api.openplay.io",
    apiKeyId: config.apiKeyId,
    apiSecretKey: config.apiSecretKey,
    timeout: config.timeout,
    maxRetries: config.maxRetries,
  };

  const http = new HttpClient(httpConfig);

  return {
    artists: new ArtistsService(http),
    artResources: new ArtResourcesService(http),
    coverArt: new CoverArtService(http),
    labels: new LabelsService(http),
    projects: new ProjectsService(http),
    publishers: new PublishersService(http),
    releases: new ReleasesService(http),
    tracks: new TracksService(http),
    works: new WorksService(http),
    http,
  };
}

/**
 * Create an OpenPlay API client from environment variables
 *
 * Reads from:
 * - OPENPLAY_API_KEY_ID
 * - OPENPLAY_API_SECRET_KEY
 * - OPENPLAY_BASE_URL (optional)
 *
 * @example
 * ```typescript
 * import { createClientFromEnv } from 'openplay-sdk/sdk'
 *
 * // Uses OPENPLAY_API_KEY_ID and OPENPLAY_API_SECRET_KEY
 * const client = createClientFromEnv()
 * ```
 */
export function createClientFromEnv(
  overrides?: Partial<OpenPlayClientConfig>,
): OpenPlayClient {
  const apiKeyId = process.env.OPENPLAY_API_KEY_ID;
  const apiSecretKey = process.env.OPENPLAY_API_SECRET_KEY;
  const baseUrl = process.env.OPENPLAY_BASE_URL;

  if (!apiKeyId) {
    throw new Error("OPENPLAY_API_KEY_ID environment variable is required");
  }

  if (!apiSecretKey) {
    throw new Error("OPENPLAY_API_SECRET_KEY environment variable is required");
  }

  return createClient({
    apiKeyId,
    apiSecretKey,
    baseUrl,
    ...overrides,
  });
}
