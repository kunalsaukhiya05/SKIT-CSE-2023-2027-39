// server/tests/routeMountCheck.test.js
// Week 20 — Verifies core Express route modules load cleanly without syntax errors
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");

const CORE_ROUTES = [
  "../routes/student.route",
  "../routes/teacher.route",
  "../routes/class.route",
  "../routes/assignment.route",
  "../routes/resource.route",
  "../routes/attendance.route",
  "../routes/notification.route",
];

function runTests() {
  console.log("=== Running Core Route Load Check (Week 20) ===");

  CORE_ROUTES.forEach((routePath) => {
    const router = require(routePath);
    assert.strictEqual(typeof router, "function", `${routePath} should export an Express router`);
    console.log(`PASS: ${routePath}`);
  });

  console.log("=== All Core Route Load Checks Passed ===");
}

try {
  runTests();
  process.exit(0);
} catch (err) {
  console.error("FAIL:", err.message);
  process.exit(1);
}
