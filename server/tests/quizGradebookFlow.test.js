// server/tests/quizGradebookFlow.test.js
// Week 19 — Regression checks for Quiz & Notification helper modules
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");

function runTests() {
  console.log("=== Running Quiz & Notification Regression Tests (Week 19) ===");

  // Test 1: quiz controller & route exports
  const quizController = require("../contollers/quiz.controller");
  const quizRoute = require("../routes/quiz.route");
  assert.strictEqual(typeof quizController, "object", "quiz.controller should export an object");
  assert.strictEqual(typeof quizRoute, "function", "quiz.route should export an Express router");
  console.log("PASS: quiz controller and route exports verified");

  // Test 2: notificationHelper exports
  const notificationHelper = require("../utils/notificationHelper");
  assert.strictEqual(typeof notificationHelper, "object", "notificationHelper should export an object");
  console.log("PASS: notificationHelper module loaded cleanly");

  // Test 3: pdfReportGenerator exports
  const pdfReport = require("../utils/pdfReportGenerator");
  assert.strictEqual(typeof pdfReport, "object", "pdfReportGenerator should export an object");
  console.log("PASS: pdfReportGenerator module loaded cleanly");

  console.log("=== All Quiz & Notification Regression Tests Passed ===");
}

try {
  runTests();
  process.exit(0);
} catch (err) {
  console.error("FAIL:", err.message);
  process.exit(1);
}
