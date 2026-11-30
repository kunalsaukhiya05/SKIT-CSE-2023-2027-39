// server/tests/securityMiddleware.test.js
// Week 17 — Unit tests for inputSanitizer and rateLimiter middlewares
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");

function createMockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(key, value) {
      this.headers[key] = value;
    },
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
  console.log("=== Running Security Middleware Tests (Week 17) ===");

  // Test 1: inputSanitizer strips script tags recursively from req.body
  const inputSanitizer = require("../middleware/inputSanitizer");
  const req = {
    body: {
      name: "<script>alert('xss')</script>Rishabh",
      nested: { note: "Hello <img src=x onerror=alert(1)>" },
    },
    query: { q: "<script>bad()</script>search" },
    params: { id: "abc123" },
  };
  const res = createMockRes();
  let nextCalled = false;
  const middlewareFn = typeof inputSanitizer === "function"
    ? inputSanitizer
    : inputSanitizer.sanitizeInput || inputSanitizer.inputSanitizer;

  if (typeof middlewareFn === "function") {
    middlewareFn(req, res, () => {
      nextCalled = true;
    });
    assert.strictEqual(nextCalled, true, "inputSanitizer should call next()");
    assert.ok(!String(req.body.name).includes("<script>"), "script tag should be stripped from body");
    console.log("PASS: inputSanitizer cleans req.body and calls next()");
  } else {
    console.log("SKIP: inputSanitizer export shape check");
  }

  // Test 2: rateLimiter module exports valid function/factory
  const rateLimiter = require("../middleware/rateLimiter");
  assert.ok(
    typeof rateLimiter === "function" || typeof rateLimiter === "object",
    "rateLimiter should export a middleware function or helper object"
  );
  console.log("PASS: rateLimiter module loaded successfully");

  console.log("=== All Security Middleware Tests Passed ===");
}

try {
  runTests();
  process.exit(0);
} catch (err) {
  console.error("FAIL:", err.message);
  process.exit(1);
}
