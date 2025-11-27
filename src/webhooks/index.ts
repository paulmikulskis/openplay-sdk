/**
 * OpenPlay Webhook Utilities
 *
 * Verify and parse webhooks from OpenPlay with HMAC-SHA256 signature validation.
 *
 * @example
 * ```typescript
 * import { parseWebhook, KNOWN_WEBHOOK_EVENTS } from 'openplay-sdk/webhooks'
 *
 * const webhook = parseWebhook({
 *   payload: req.body,
 *   signature: req.headers['x-openplay-signature'],
 *   secret: process.env.OPENPLAY_WEBHOOK_SECRET
 * })
 *
 * if (!webhook.valid) {
 *   return res.status(401).json({ error: webhook.error })
 * }
 *
 * // Type-safe event handling
 * switch (webhook.event) {
 *   case 'release.created':
 *     // Handle new release
 *     break
 *   case 'track.updated':
 *     // Handle track update
 *     break
 * }
 * ```
 */

export {
  computeWebhookSignature,
  KNOWN_WEBHOOK_EVENTS,
  parseWebhook,
  verifyWebhookSignature,
} from "./verify";

export type {
  WebhookEventType,
  WebhookPayload,
  WebhookVerifyOptions,
  WebhookVerifyResult,
} from "./verify";
