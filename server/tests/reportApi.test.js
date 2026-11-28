// server/tests/reportApi.test.js
// Week 17 — Unit & integration checks for Report API & Email Helper
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");
const { sendEmail, sendDeadlineReminder } = require("../utils/emailHelper");

async function runTests() {
  console.log("=== Running Report & Email Helper Tests (Week 17) ===");

  // Test 1: sendEmail skips cleanly in dev mode when SMTP_USER is unset
  const prevSmtpUser = process.env.SMTP_USER;
  delete process.env.SMTP_USER;

  const emailResult = await sendEmail({
    to: "student@skit.ac.in",
    subject: "Test Progress Report",
    text: "Hello from GyaanSetu",
  });
  assert.strictEqual(emailResult.skipped, true, "sendEmail should skip when SMTP_USER is missing");
  console.log("PASS: sendEmail dev-mode fallback skips safely");

  // Test 2: sendDeadlineReminder handles missing SMTP credentials gracefully
  const reminderResult = await sendDeadlineReminder(
    "student@skit.ac.in",
    "Rishabh",
    "DBMS Assignment 3",
    "2026-12-05",
    "CSE Sem 7"
  );
  assert.strictEqual(reminderResult.skipped, true, "sendDeadlineReminder should skip when SMTP_USER is missing");
  console.log("PASS: sendDeadlineReminder dev-mode fallback skips safely");

  // Restore env
  if (prevSmtpUser !== undefined) process.env.SMTP_USER = prevSmtpUser;

  // Test 3: report controller exports expected handler functions
  const reportController = require("../contollers/report.controller");
  assert.strictEqual(typeof reportController.getStudentProgressReport, "function");
  assert.strictEqual(typeof reportController.exportClassGradebookCSV, "function");
  assert.strictEqual(typeof reportController.emailStudentProgressReport, "function");
  console.log("PASS: report.controller exports all expected handlers");

  // Test 4: report route exports Express router
  const reportRoute = require("../routes/report.route");
  assert.strictEqual(typeof reportRoute, "function", "report.route should export an Express router");
  console.log("PASS: report.route exports valid Express router");

  console.log("=== All Report & Email Helper Tests Passed ===");
}

runTests()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("FAIL:", err.message);
    process.exit(1);
  });
