/**
 * healthAndMiddleware.test.js
 * Verification suite checking all Express security, rate-limit, and telemetry middlewares
 * as well as healthCheck route handler exports.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

const assert = require("assert");
const { requestLogger } = require("../middleware/requestLogger");
const { responseCacheHeaders } = require("../middleware/responseCacheHeaders");
const { rateLimiter } = require("../middleware/rateLimiter");
const healthController = require("../contollers/healthCheck.controller");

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

console.log("\n=== Running Middleware & Health Check Integration Suite ===\n");

runTest("requestLogger and responseCacheHeaders export valid Express middleware functions", () => {
  assert.strictEqual(typeof requestLogger(), "function");
  assert.strictEqual(typeof responseCacheHeaders(), "function");
  assert.strictEqual(requestLogger().length, 3);
  assert.strictEqual(responseCacheHeaders().length, 3);
});

runTest("rateLimiter enforces max request threshold with 429 status", () => {
  const limiter = rateLimiter({ windowMs: 10000, max: 2, message: "Limit hit" });
  const req = { ip: "127.0.0.99" };
  let statusAssigned = 200;
  let jsonBody = null;
  let nextCount = 0;

  const res = {
    set: () => {},
    status: (code) => {
      statusAssigned = code;
      return res;
    },
    json: (body) => {
      jsonBody = body;
      return res;
    },
  };

  limiter(req, res, () => nextCount++);
  limiter(req, res, () => nextCount++);
  limiter(req, res, () => nextCount++);

  assert.strictEqual(nextCount, 2);
  assert.strictEqual(statusAssigned, 429);
  assert.strictEqual(jsonBody.success, false);
  assert.strictEqual(jsonBody.message, "Limit hit");
});

runTest("healthCheck controller exports pingHealth and getSystemHealth handlers", () => {
  assert.strictEqual(typeof healthController.pingHealth, "function");
  assert.strictEqual(typeof healthController.getSystemHealth, "function");
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
process.exit(failed > 0 ? 1 : 0);
