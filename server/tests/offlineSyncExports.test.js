// server/tests/offlineSyncExports.test.js
// Week 20 — Checks offline sync and bandwidth utility exports
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");

function runTests() {
  console.log("=== Running Offline Sync & Bandwidth Export Tests (Week 20) ===");

  const syncAuditController = require("../contollers/syncAudit.controller");
  const syncAuditRoute = require("../routes/syncAudit.route");
  assert.strictEqual(typeof syncAuditController, "object");
  assert.strictEqual(typeof syncAuditRoute, "function");
  console.log("PASS: syncAudit controller and route exports verified");

  const ruralAnalyticsRoute = require("../routes/ruralAnalytics.route");
  assert.strictEqual(typeof ruralAnalyticsRoute, "function");
  console.log("PASS: ruralAnalytics route export verified");

  const networkAuditRoute = require("../routes/networkAudit.route");
  assert.strictEqual(typeof networkAuditRoute, "function");
  console.log("PASS: networkAudit route export verified");

  console.log("=== All Offline Sync & Bandwidth Export Tests Passed ===");
}

try {
  runTests();
  process.exit(0);
} catch (err) {
  console.error("FAIL:", err.message);
  process.exit(1);
}
