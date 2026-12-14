// server/tests/envConfigCheck.test.js
// Week 19 — Verifies required env keys are documented in server/.env.example
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");
const fs = require("fs");
const path = require("path");

function runTests() {
  console.log("=== Running Server Env Config Check (Week 19) ===");

  const envExamplePath = path.join(__dirname, "..", ".env.example");
  assert.ok(fs.existsSync(envExamplePath), "server/.env.example should exist");

  const content = fs.readFileSync(envExamplePath, "utf-8");
  const expectedKeys = ["PORT", "MONGO_URI", "SECRET_KEY"];

  expectedKeys.forEach((key) => {
    assert.ok(content.includes(key), `Expected ${key} to be documented in server/.env.example`);
  });

  console.log("PASS: All core env keys documented in server/.env.example");
  console.log("=== Env Config Check Passed ===");
}

try {
  runTests();
  process.exit(0);
} catch (err) {
  console.error("FAIL:", err.message);
  process.exit(1);
}
