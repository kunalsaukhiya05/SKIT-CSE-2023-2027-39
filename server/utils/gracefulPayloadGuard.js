/**
 * gracefulPayloadGuard.js
 * Rejects oversized JSON/form request bodies early using Content-Length checks
 * so rural clients receive clear, actionable 413 JSON diagnostics instead of timeouts.
 *
 * Author: Kunal Saukhiya | Sprint 6
 */

const DEFAULT_MAX_BYTES = 2 * 1024 * 1024; // 2 MB cap for non-media API payloads

/**
 * Parse positive integer byte limit cleanly with a safe fallback.
 */
function normalizeByteLimit(limitBytes) {
  const num = Number(limitBytes);
  return Number.isFinite(num) && num > 0 ? Math.floor(num) : DEFAULT_MAX_BYTES;
}

/**
 * Express middleware enforcing Content-Length bounds before downstream route execution.
 */
function gracefulPayloadGuard({ maxBytes = DEFAULT_MAX_BYTES, skipPaths = ["/api/notes", "/api/resource"] } = {}) {
  const limit = normalizeByteLimit(maxBytes);

  return (req, res, next) => {
    const shouldSkip = skipPaths.some((prefix) => req.originalUrl?.startsWith(prefix));
    if (shouldSkip) return next();

    const contentLengthHeader = req.headers?.["content-length"];
    if (!contentLengthHeader) return next();

    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > limit) {
      const limitKb = Math.round(limit / 1024);
      return res.status(413).json({
        success: false,
        message: `Request payload exceeds ${limitKb} KB low-bandwidth limit. Please compress or split your submission.`,
        maxBytes: limit,
        receivedBytes: declaredBytes,
      });
    }

    return next();
  };
}

module.exports = {
  DEFAULT_MAX_BYTES,
  normalizeByteLimit,
  gracefulPayloadGuard,
};
