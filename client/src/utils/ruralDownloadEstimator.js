/**
 * ruralDownloadEstimator.js
 * Calculates estimated download duration and human-readable file sizes for
 * lecture notes and offline packs across rural 2G, 3G, and 4G links.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

const TIER_SPEED_KBPS = {
  "slow-2g": 32,
  "2g": 80,
  "3g": 384,
  "4g": 3072,
};

/**
 * Format raw byte count into compact human-readable string (B, KB, MB).
 */
export function formatBytesCompact(bytes = 0) {
  const safeBytes = Math.max(0, Number(bytes) || 0);
  if (safeBytes < 1024) return `${safeBytes} B`;
  if (safeBytes < 1024 * 1024) return `${(safeBytes / 1024).toFixed(1)} KB`;
  return `${(safeBytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Format duration in seconds into a concise rural-friendly ETA label.
 */
export function formatEtaLabel(seconds = 0) {
  const s = Math.max(0, Math.round(seconds));
  if (s < 5) return "< 5 sec";
  if (s < 60) return `~${s} sec`;
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return rem > 0 ? `~${mins}m ${rem}s` : `~${mins} min`;
}

/**
 * Estimate download duration in seconds and friendly label for a given file size and network tier.
 */
export function estimateRuralDownload(fileBytes, effectiveType = "3g") {
  const normalized = String(effectiveType || "3g").trim().toLowerCase();
  const kbps = TIER_SPEED_KBPS[normalized] || TIER_SPEED_KBPS["3g"];
  const bytesPerSecond = (kbps * 1000) / 8;
  const safeBytes = Math.max(0, Number(fileBytes) || 0);
  const estimatedSeconds = safeBytes / bytesPerSecond;

  return {
    effectiveType: normalized,
    kbps,
    sizeLabel: formatBytesCompact(safeBytes),
    estimatedSeconds: Number(estimatedSeconds.toFixed(1)),
    etaLabel: formatEtaLabel(estimatedSeconds),
    isHeavyOn2G: (normalized === "2g" || normalized === "slow-2g") && safeBytes > 2 * 1024 * 1024,
  };
}
