/**
 * ruralNetworkUtils.test.js
 * Verification suite for rural compression helpers, request latency profiler, and cache headers.
 * Author: Kunal Saukhiya | Sprint 5
 */

const assert = require("assert");
const {
  getRecommendedChunkSize,
  computeBandwidthSavings,
  buildWeakETag,
} = require("../utils/ruralCompressionHelper");
const { requestLogger } = require("../middleware/requestLogger");
const { responseCacheHeaders } = require("../middleware/responseCacheHeaders");

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}: ${err.message}`);
    failed++;
  }
}

console.log("\n=== Running Rural Network Utility Verification Suite ===\n");

runTest("getRecommendedChunkSize maps slow-2g, 2g, 3g, and 4g tiers accurately", () => {
  assert.strictEqual(getRecommendedChunkSize("slow-2g"), 8192);
  assert.strictEqual(getRecommendedChunkSize("2G"), 16384);
  assert.strictEqual(getRecommendedChunkSize("3g"), 65536);
  assert.strictEqual(getRecommendedChunkSize("4g"), 262144);
  assert.strictEqual(getRecommendedChunkSize("unknown"), 65536);
});

runTest("computeBandwidthSavings calculates byte reduction and percentage safely", () => {
  const res = computeBandwidthSavings(1000, 250);
  assert.strictEqual(res.savedBytes, 750);
  assert.strictEqual(res.savingsPercent, 75);

  const zeroRes = computeBandwidthSavings(0, 0);
  assert.strictEqual(zeroRes.savingsPercent, 0);
});

runTest("buildWeakETag produces stable W/ weak ETag strings", () => {
  const tag1 = buildWeakETag("note-123", "2026-12-09");
  const tag2 = buildWeakETag("note-123", "2026-12-09");
  const tag3 = buildWeakETag("note-123", "2026-12-10");
  assert.ok(tag1.startsWith('W/"'));
  assert.strictEqual(tag1, tag2);
  assert.notStrictEqual(tag1, tag3);
});

runTest("requestLogger attaches X-Response-Time header on response completion", () => {
  const middleware = requestLogger({ silent: true });
  const headers = {};
  const req = { method: "GET", originalUrl: "/api/health/ping" };
  const res = {
    headersSent: false,
    statusCode: 200,
    setHeader: (k, v) => {
      headers[k] = v;
    },
    end: () => {},
  };

  let nextCalled = false;
  middleware(req, res, () => {
    nextCalled = true;
  });
  assert.strictEqual(nextCalled, true);

  res.end();
  assert.ok(headers["X-Response-Time"], "Expected X-Response-Time header to be set");
  assert.ok(headers["X-Response-Time"].endsWith("ms"));
});

runTest("responseCacheHeaders caches GET notes endpoints and disables store on POST", () => {
  const middleware = responseCacheHeaders({ maxAgeSeconds: 180 });

  const getHeaders = {};
  middleware(
    { method: "GET", originalUrl: "/api/notes/all" },
    { setHeader: (k, v) => (getHeaders[k] = v) },
    () => {}
  );
  assert.ok(getHeaders["Cache-Control"].includes("max-age=180"));

  const postHeaders = {};
  middleware(
    { method: "POST", originalUrl: "/api/notes/create" },
    { setHeader: (k, v) => (postHeaders[k] = v) },
    () => {}
  );
  assert.strictEqual(postHeaders["Cache-Control"], "no-store");
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) process.exit(1);
