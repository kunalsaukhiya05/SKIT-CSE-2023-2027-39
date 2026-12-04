/**
 * sessionStorageGuard.js
 * Quota-safe localStorage wrapper with TTL expiry and automatic stale-cache eviction.
 * Prevents browser storage quota exceptions on low-end rural mobile devices.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

const PREFIX = "gs_cache_";

/**
 * Remove all expired cache entries to reclaim browser storage space.
 */
export function purgeExpiredEntries(now = Date.now()) {
  let removed = 0;
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(PREFIX)) continue;

      try {
        const parsed = JSON.parse(localStorage.getItem(key));
        if (parsed && typeof parsed.expiresAt === "number" && parsed.expiresAt <= now) {
          localStorage.removeItem(key);
          removed += 1;
        }
      } catch {
        localStorage.removeItem(key);
        removed += 1;
      }
    }
  } catch {
    return removed;
  }
  return removed;
}

/**
 * Persist a JSON-serializable payload with a Time-To-Live (default 24 hours).
 */
export function setCachedItem(key, value, ttlMs = 24 * 60 * 60 * 1000) {
  const namespacedKey = `${PREFIX}${key}`;
  const envelope = JSON.stringify({
    value,
    savedAt: Date.now(),
    expiresAt: Date.now() + ttlMs,
  });

  try {
    localStorage.setItem(namespacedKey, envelope);
    return true;
  } catch {
    // Reclaim expired items and retry once on quota exceeded
    purgeExpiredEntries();
    try {
      localStorage.setItem(namespacedKey, envelope);
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * Retrieve cached data if present and unexpired; deletes expired entries on read.
 */
export function getCachedItem(key, fallback = null) {
  const namespacedKey = `${PREFIX}${key}`;
  try {
    const raw = localStorage.getItem(namespacedKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.expiresAt !== "number" || parsed.expiresAt <= Date.now()) {
      localStorage.removeItem(namespacedKey);
      return fallback;
    }
    return parsed.value;
  } catch {
    return fallback;
  }
}
