/**
 * Webhook signature verification for OpenPlay
 *
 * OpenPlay sends webhooks with HMAC-SHA256 signatures in the X-Openplay-Signature header.
 * Use these utilities to verify webhook authenticity.
 */

import { createHmac, timingSafeEqual } from "node:crypto";

/** Webhook verification options */
export interface WebhookVerifyOptions {
  /** The raw request body (must be the exact bytes received) */
  payload: string | Buffer;
  /** The signature from the X-Openplay-Signature header */
  signature: string;
  /** Your webhook secret key */
  secret: string;
  /** Signature algorithm (default: sha256) */
  algorithm?: "sha256" | "sha512";
}

/** Webhook verification result */
export interface WebhookVerifyResult {
  /** Whether the signature is valid */
  valid: boolean;
  /** Error message if verification failed */
  error?: string;
}

/**
 * Verify a webhook signature
 *
 * @example
 * ```typescript
 * import { verifyWebhookSignature } from 'openplay-sdk/webhooks'
 *
 * // In your webhook handler
 * const result = verifyWebhookSignature({
 *   payload: req.body, // raw body string/buffer
 *   signature: req.headers['x-openplay-signature'],
 *   secret: process.env.OPENPLAY_WEBHOOK_SECRET
 * })
 *
 * if (!result.valid) {
 *   return res.status(401).json({ error: 'Invalid signature' })
 * }
 *
 * // Process the webhook...
 * ```
 */
export function verifyWebhookSignature(
  options: WebhookVerifyOptions,
): WebhookVerifyResult {
  const { payload, signature, secret, algorithm = "sha256" } = options;

  if (!payload) {
    return { valid: false, error: "Missing payload" };
  }

  if (!signature) {
    return { valid: false, error: "Missing signature" };
  }

  if (!secret) {
    return { valid: false, error: "Missing secret" };
  }

  try {
    // Compute expected signature
    const payloadBuffer =
      typeof payload === "string" ? Buffer.from(payload, "utf8") : payload;
    const hmac = createHmac(algorithm, secret);
    hmac.update(payloadBuffer);
    const expectedSignature = hmac.digest("hex");

    // Parse signature header (may be prefixed with algorithm like "sha256=...")
    let actualSignature = signature;
    if (signature.includes("=")) {
      const [, sig] = signature.split("=");
      if (sig) actualSignature = sig;
    }

    // Use timing-safe comparison to prevent timing attacks
    const expectedBuffer = Buffer.from(expectedSignature, "hex");
    const actualBuffer = Buffer.from(actualSignature, "hex");

    if (expectedBuffer.length !== actualBuffer.length) {
      return { valid: false, error: "Signature length mismatch" };
    }

    const isValid = timingSafeEqual(expectedBuffer, actualBuffer);

    return isValid
      ? { valid: true }
      : { valid: false, error: "Signature mismatch" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return { valid: false, error: `Verification failed: ${message}` };
  }
}

/**
 * Compute a webhook signature for testing purposes
 *
 * @example
 * ```typescript
 * import { computeWebhookSignature } from 'openplay-sdk/webhooks'
 *
 * const payload = JSON.stringify({ event: 'release.updated', data: {...} })
 * const signature = computeWebhookSignature(payload, 'your-secret')
 * // Use signature in test requests
 * ```
 */
export function computeWebhookSignature(
  payload: string | Buffer,
  secret: string,
  algorithm: "sha256" | "sha512" = "sha256",
): string {
  const payloadBuffer =
    typeof payload === "string" ? Buffer.from(payload, "utf8") : payload;
  const hmac = createHmac(algorithm, secret);
  hmac.update(payloadBuffer);
  return `${algorithm}=${hmac.digest("hex")}`;
}

/**
 * Known webhook event types
 *
 * NOTE: This list may be incomplete. OpenPlay's webhook documentation should be
 * consulted for the authoritative list of event types. The WebhookEventType allows
 * any string to accommodate undocumented or future event types.
 *
 * Common patterns observed:
 * - Resource events: `{resource}.{action}` (e.g., "release.created", "track.updated")
 * - Bulk operations: `bulk_job.{status}` (e.g., "bulk_job.completed")
 * - Distribution: `release.distributed`, `release.validated`
 */
export const KNOWN_WEBHOOK_EVENTS = [
  // Release events
  "release.created",
  "release.updated",
  "release.deleted",
  "release.distributed",
  "release.validated",
  // Track events
  "track.created",
  "track.updated",
  "track.deleted",
  // Artist events
  "artist.created",
  "artist.updated",
  // Work events
  "work.created",
  "work.updated",
  // Bulk job events
  "bulk_job.completed",
  "bulk_job.failed",
] as const;

/**
 * Webhook event type
 *
 * Accepts known event types plus any string for forward compatibility
 * with undocumented or future event types from OpenPlay.
 */
export type WebhookEventType =
  | (typeof KNOWN_WEBHOOK_EVENTS)[number]
  | (string & {});

/**
 * Webhook payload structure
 *
 * The exact payload structure may vary by event type. Consult OpenPlay's
 * webhook documentation for event-specific payload schemas.
 */
export interface WebhookPayload<T = unknown> {
  /** Event type (e.g., "release.created", "track.updated") */
  event: WebhookEventType;
  /** Event timestamp (ISO 8601 format) */
  timestamp: string;
  /** Event-specific data - structure varies by event type */
  data: T;
  /** Unique webhook delivery ID for deduplication */
  delivery_id?: string;
}

/**
 * Parse and verify a webhook in one step
 *
 * @example
 * ```typescript
 * import { parseWebhook } from 'openplay-sdk/webhooks'
 *
 * const webhook = parseWebhook<{ id: number }>({
 *   payload: req.body,
 *   signature: req.headers['x-openplay-signature'],
 *   secret: process.env.OPENPLAY_WEBHOOK_SECRET
 * })
 *
 * if (!webhook.valid) {
 *   return res.status(401).json({ error: webhook.error })
 * }
 *
 * console.log(webhook.event, webhook.data)
 * ```
 */
export function parseWebhook<T = unknown>(
  options: WebhookVerifyOptions,
): WebhookVerifyResult & Partial<WebhookPayload<T>> {
  const verifyResult = verifyWebhookSignature(options);

  if (!verifyResult.valid) {
    return verifyResult;
  }

  try {
    const payloadString =
      typeof options.payload === "string"
        ? options.payload
        : options.payload.toString("utf8");

    const parsed = JSON.parse(payloadString) as WebhookPayload<T>;

    return {
      valid: true,
      event: parsed.event,
      timestamp: parsed.timestamp,
      data: parsed.data,
      delivery_id: parsed.delivery_id,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return { valid: false, error: `Failed to parse payload: ${message}` };
  }
}
