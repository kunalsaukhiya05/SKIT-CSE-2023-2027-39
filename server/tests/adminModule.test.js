// server/tests/adminModule.test.js
// Week 21 — Integration export checks for Admin, AI, and Chatbot modules
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");

function runTests() {
  console.log("=== Running Admin & AI Module Integration Tests (Week 21) ===");

  const adminController = require("../contollers/admin.controller");
  const adminRoute = require("../routes/admin.route");
  assert.strictEqual(typeof adminController, "object", "admin.controller should export an object");
  assert.strictEqual(typeof adminRoute, "function", "admin.route should export an Express router");
  console.log("PASS: admin controller and route exports verified");

  const aiRoute = require("../routes/ai.route");
  assert.strictEqual(typeof aiRoute, "function", "ai.route should export an Express router");
  console.log("PASS: ai.route export verified");

  const chatbotRoute = require("../routes/chatbot.route");
  assert.strictEqual(typeof chatbotRoute, "function", "chatbot.route should export an Express router");
  console.log("PASS: chatbot.route export verified");

  console.log("=== All Admin & AI Module Tests Passed ===");
}

try {
  runTests();
  process.exit(0);
} catch (err) {
  console.error("FAIL:", err.message);
  process.exit(1);
}
