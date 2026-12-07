// server/tests/healthCheck.test.js
// Week 18 — Unit tests for lightweight rural latency ping endpoint
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");
const { pingHealth, getSystemHealth } = require("../contollers/healthCheck.controller");

function createMockRes() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

function runTests() {
  console.log("=== Running Health Check Unit Tests (Week 18) ===");

  // Test 1: pingHealth without query param
  const res1 = createMockRes();
  pingHealth({ query: {} }, res1);
  assert.strictEqual(res1.statusCode, 200);
  assert.strictEqual(res1.body.status, "ok");
  assert.strictEqual(typeof res1.body.st, "number");
  console.log("PASS: pingHealth returns 200 ok with server timestamp");

  // Test 2: pingHealth with client timestamp estimates RTT
  const sentAt = Date.now() - 45;
  const res2 = createMockRes();
  pingHealth({ query: { t: String(sentAt) } }, res2);
  assert.strictEqual(res2.statusCode, 200);
  assert.ok(res2.body.rttEstimateMs >= 0, "rttEstimateMs should be non-negative");
  console.log("PASS: pingHealth computes rttEstimateMs when query.t is provided");

  // Test 3: getSystemHealth is exported as an async handler
  assert.strictEqual(typeof getSystemHealth, "function");
  console.log("PASS: getSystemHealth handler export verified");

  console.log("=== All Health Check Unit Tests Passed ===");
}

try {
  runTests();
  process.exit(0);
} catch (err) {
  console.error("FAIL:", err.message);
  process.exit(1);
}
