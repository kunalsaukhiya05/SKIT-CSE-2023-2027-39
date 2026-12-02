/**
 * requestLogger.js
 * Lightweight HTTP latency & response-time profiling middleware for rural traffic auditing.
 * Attaches an X-Response-Time header and logs slow requests (> 500ms) for diagnostics.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

const SLOW_THRESHOLD_MS = 500;

/**
 * Express middleware that measures request execution time using high-resolution timers.
 */
function requestLogger({ slowThresholdMs = SLOW_THRESHOLD_MS, silent = false } = {}) {
  return (req, res, next) => {
    const startNs = process.hrtime.bigint();
    const originalEnd = res.end;

    res.end = function wrappedEnd(...args) {
      const durationMs = Number(process.hrtime.bigint() - startNs) / 1e6;
      if (!res.headersSent) {
        res.setHeader("X-Response-Time", `${durationMs.toFixed(1)}ms`);
      }

      if (!silent && durationMs >= slowThresholdMs) {
        console.warn(
          `[SlowRequest] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs.toFixed(1)}ms)`
        );
      }

      return originalEnd.apply(this, args);
    };

    next();
  };
}

module.exports = { requestLogger, SLOW_THRESHOLD_MS };
