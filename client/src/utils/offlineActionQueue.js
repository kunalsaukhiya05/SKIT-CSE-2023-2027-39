/**
 * offlineActionQueue.js
 * Typed persistent action queue for deferred student actions (attendance pings,
 * quiz answers, and note bookmarks) with idempotency keys and retry timestamps.
 *
 * Author: Kunal Saukhiya | Sprint 6
 */

import { getCachedItem, setCachedItem } from "./sessionStorageGuard";

const QUEUE_KEY = "offline_action_queue_v1";
const MAX_QUEUE_LENGTH = 100;

function readQueue() {
  const items = getCachedItem(QUEUE_KEY, []);
  return Array.isArray(items) ? items : [];
}

function writeQueue(items) {
  return setCachedItem(QUEUE_KEY, items.slice(-MAX_QUEUE_LENGTH), 7 * 24 * 60 * 60 * 1000);
}

/**
 * Enqueue an offline student action with a deterministic idempotency key.
 */
export function enqueueOfflineAction({ type, payload = {}, idempotencyKey }) {
  const queue = readQueue();
  const key = idempotencyKey || `${type}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  if (queue.some((item) => item.idempotencyKey === key)) {
    return queue.length;
  }

  queue.push({
    idempotencyKey: key,
    type,
    payload,
    attempts: 0,
    createdAt: new Date().toISOString(),
    nextRetryAt: Date.now(),
  });

  writeQueue(queue);
  return queue.length;
}

/**
 * Return queued actions eligible for retry at the given timestamp.
 */
export function getReadyActions(now = Date.now()) {
  return readQueue().filter((item) => (item.nextRetryAt || 0) <= now);
}

/**
 * Remove a processed action by idempotency key after server acknowledgement.
 */
export function acknowledgeAction(idempotencyKey) {
  const next = readQueue().filter((item) => item.idempotencyKey !== idempotencyKey);
  writeQueue(next);
  return next.length;
}

export function getOfflineQueueSize() {
  return readQueue().length;
}
