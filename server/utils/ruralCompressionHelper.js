/**
 * ruralCompressionHelper.js
 * Computes adaptive streaming chunk sizes, weak ETag hashes, and payload savings metrics
 * for rural 2G/3G file downloads (notes, assignments, and offline bundles).
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

const crypto = require("crypto");

const TIER_CHUNK_BYTES = {
  "slow-2g": 8 * 1024,
  "2g": 16 * 1024,
  "3g": 64 * 1024,
  "4g": 256 * 1024,
};

/**
 * Resolve optimal download chunk size in bytes for a given network effectiveType.
 */
function getRecommendedChunkSize(effectiveType = "3g") {
  const normalized = String(effectiveType || "3g").trim().toLowerCase();
  return TIER_CHUNK_BYTES[normalized] || TIER_CHUNK_BYTES["3g"];
}

/**
 * Calculate compression savings percentage and byte reduction for telemetry logging.
 */
function computeBandwidthSavings(originalBytes, compressedBytes) {
  const orig = Math.max(0, Number(originalBytes) || 0);
  const comp = Math.max(0, Number(compressedBytes) || 0);
  if (orig === 0) {
    return { originalBytes: 0, compressedBytes: 0, savedBytes: 0, savingsPercent: 0 };
  }
  const savedBytes = Math.max(0, orig - comp);
  const savingsPercent = Number(((savedBytes / orig) * 100).toFixed(1));
  return { originalBytes: orig, compressedBytes: comp, savedBytes, savingsPercent };
}

/**
 * Generate a deterministic weak ETag for cached rural resource metadata.
 */
function buildWeakETag(identifier, updatedAt = "") {
  const digest = crypto
    .createHash("sha1")
    .update(`${identifier}:${updatedAt}`)
    .digest("hex")
    .slice(0, 12);
  return `W/"${digest}"`;
}

module.exports = {
  TIER_CHUNK_BYTES,
  getRecommendedChunkSize,
  computeBandwidthSavings,
  buildWeakETag,
};
