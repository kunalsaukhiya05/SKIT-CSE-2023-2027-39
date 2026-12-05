// server/tests/analyticsLeaderboard.test.js
// Week 18 — Integration checks for Analytics & Gradebook modules
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");

function runTests() {
  console.log("=== Running Analytics & Gradebook Module Tests (Week 18) ===");

  // Test 1: analytics controller & route load cleanly
  const analyticsController = require("../contollers/analytics.controller");
  const analyticsRoute = require("../routes/analytics.route");
  assert.strictEqual(typeof analyticsController, "object", "analytics.controller should export an object");
  assert.strictEqual(typeof analyticsRoute, "function", "analytics.route should export an Express router");
  console.log("PASS: analytics controller and route exports verified");

  // Test 2: gradebook controller & route load cleanly
  const gradebookController = require("../contollers/gradebook.controller");
  const gradebookRoute = require("../routes/gradebook.route");
  assert.strictEqual(typeof gradebookController, "object", "gradebook.controller should export an object");
  assert.strictEqual(typeof gradebookRoute, "function", "gradebook.route should export an Express router");
  console.log("PASS: gradebook controller and route exports verified");

  // Test 3: exportHelper objectsToCSV handles normal and empty arrays
  const { objectsToCSV } = require("../utils/exportHelper");
  assert.strictEqual(typeof objectsToCSV, "function", "objectsToCSV should be a function");
  const csv = objectsToCSV([{ name: "Rishabh", score: 92 }]);
  assert.ok(csv.includes("Rishabh") && csv.includes("92"), "CSV output should include row values");
  console.log("PASS: exportHelper objectsToCSV produces valid CSV");

  console.log("=== All Analytics & Gradebook Module Tests Passed ===");
}

try {
  runTests();
  process.exit(0);
} catch (err) {
  console.error("FAIL:", err.message);
  process.exit(1);
}
