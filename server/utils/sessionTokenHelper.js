/**
 * sessionTokenHelper.js
 * Shared JWT Bearer extraction and payload expiry inspection helpers for
 * authentication middlewares and diagnostic health checks.
 *
 * Author: Kunal Saukhiya | Sprint 6
 */

/**
 * Extract raw JWT token from Authorization header (`Bearer <token>`) or fallback cookie map.
 */
function extractBearerToken(headers = {}, cookies = {}, cookieKey = "StudentToken") {
  const authHeader = headers.authorization || headers.Authorization;
  if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }

  if (cookies && typeof cookies[cookieKey] === "string" && cookies[cookieKey].trim()) {
    return cookies[cookieKey].trim();
  }

  return null;
}

/**
 * Decode JWT payload claims without cryptographic verification for expiry diagnostics.
 */
function decodeJwtClaimsUnsafe(token) {
  if (typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    const normalized = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = Buffer.from(normalized, "base64").toString("utf8");
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/**
 * Check whether an already-decoded or raw token has passed its `exp` Unix timestamp.
 */
function isTokenExpired(token, nowSeconds = Math.floor(Date.now() / 1000)) {
  const claims = typeof token === "string" ? decodeJwtClaimsUnsafe(token) : token;
  if (!claims || typeof claims.exp !== "number") return false;
  return claims.exp <= nowSeconds;
}

module.exports = {
  extractBearerToken,
  decodeJwtClaimsUnsafe,
  isTokenExpired,
};
