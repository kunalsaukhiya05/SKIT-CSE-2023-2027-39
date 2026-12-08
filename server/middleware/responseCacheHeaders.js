/**
 * responseCacheHeaders.js
 * Adaptive HTTP Cache-Control middleware that helps rural browsers reuse downloaded
 * static study resources while preventing stale caching on auth or live endpoints.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

const CACHEABLE_PREFIXES = ["/api/notes", "/api/resource", "/api/rural-analytics"];

function responseCacheHeaders({ maxAgeSeconds = 300 } = {}) {
  return (req, res, next) => {
    if (req.method !== "GET") {
      res.setHeader("Cache-Control", "no-store");
      return next();
    }

    const isCacheableResource = CACHEABLE_PREFIXES.some((prefix) =>
      req.originalUrl.startsWith(prefix)
    );

    if (isCacheableResource) {
      res.setHeader(
        "Cache-Control",
        `private, max-age=${maxAgeSeconds}, stale-while-revalidate=${maxAgeSeconds * 2}`
      );
    } else {
      res.setHeader("Cache-Control", "no-cache");
    }

    next();
  };
}

module.exports = { responseCacheHeaders, CACHEABLE_PREFIXES };
