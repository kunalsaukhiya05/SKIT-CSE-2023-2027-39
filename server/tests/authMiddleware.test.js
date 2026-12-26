// server/tests/authMiddleware.test.js
// Week 21 — Unit tests for Student, Teacher, and Admin JWT auth middlewares
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const assert = require("assert");
const jwt = require("jsonwebtoken");

const authStudentToken = require("../middleware/authStudentToken");
const authTeacherToken = require("../middleware/authTeacherToken");
const authAdminToken = require("../middleware/authAdminToken");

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

async function runTests() {
  console.log("=== Running Auth Middleware Unit Tests (Week 21) ===");

  const emptyReq = { cookies: {}, headers: {} };

  // Test 1: authStudentToken rejects missing token with 401
  const res1 = createMockRes();
  let next1 = false;
  await authStudentToken(emptyReq, res1, () => { next1 = true; });
  assert.strictEqual(res1.statusCode, 401, "Student auth should return 401 without token");
  assert.strictEqual(next1, false, "next() must not be called without token");
  console.log("PASS: authStudentToken returns 401 on missing token");

  // Test 2: authTeacherToken rejects missing token with 401
  const res2 = createMockRes();
  let next2 = false;
  await authTeacherToken(emptyReq, res2, () => { next2 = true; });
  assert.strictEqual(res2.statusCode, 401, "Teacher auth should return 401 without token");
  assert.strictEqual(next2, false, "next() must not be called without token");
  console.log("PASS: authTeacherToken returns 401 on missing token");

  // Test 3: authAdminToken rejects missing token with 401
  const res3 = createMockRes();
  let next3 = false;
  await authAdminToken(emptyReq, res3, () => { next3 = true; });
  assert.strictEqual(res3.statusCode, 401, "Admin auth should return 401 without token");
  assert.strictEqual(next3, false, "next() must not be called without token");
  console.log("PASS: authAdminToken returns 401 on missing token");

  // Test 4: authAdminToken rejects non-admin role with 403
  const prevSecret = process.env.SECRET_KEY;
  process.env.SECRET_KEY = "test-secret-week21";
  try {
    const nonAdminToken = jwt.sign({ id: "u1", role: "student" }, process.env.SECRET_KEY);
    const req4 = { cookies: {}, headers: { authorization: `Bearer ${nonAdminToken}` } };
    const res4 = createMockRes();
    let next4 = false;
    await authAdminToken(req4, res4, () => { next4 = true; });
    assert.strictEqual(res4.statusCode, 403, "Admin auth should return 403 for non-admin role");
    assert.strictEqual(next4, false, "next() must not be called for non-admin role");
    console.log("PASS: authAdminToken returns 403 for non-admin role");

    // Test 5: authAdminToken allows valid admin token
    const adminToken = jwt.sign({ id: "a1", role: "admin" }, process.env.SECRET_KEY);
    const req5 = { cookies: { AdminToken: adminToken }, headers: {} };
    const res5 = createMockRes();
    let next5 = false;
    await authAdminToken(req5, res5, () => { next5 = true; });
    assert.strictEqual(next5, true, "next() should be called for valid admin token");
    assert.strictEqual(req5.adminId, "a1", "req.adminId should be populated from decoded token");
    console.log("PASS: authAdminToken accepts valid admin token");
  } finally {
    if (prevSecret === undefined) delete process.env.SECRET_KEY;
    else process.env.SECRET_KEY = prevSecret;
  }

  console.log("=== All Auth Middleware Unit Tests Passed ===");
}

runTests()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("FAIL:", err.message);
    process.exit(1);
  });
