/**
 * sessionAndPayloadGuard.test.js
 * Unit tests verifying sessionTokenHelper JWT parsing/expiry checks and
 * gracefulPayloadGuard Content-Length enforcement.
 *
 * Author: Kunal Saukhiya | Sprint 6
 */

const assert = require("assert");
const {
  extractBearerToken,
  decodeJwtClaimsUnsafe,
  isTokenExpired,
} = require("../utils/sessionTokenHelper");
const {
  normalizeByteLimit,
  gracefulPayloadGuard,
} = require("../utils/gracefulPayloadGuard");

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}: ${err.message}`);
    failed++;
  }
}

console.log("\n=== Running Session & Payload Guard Verification Suite ===\n");

runTest("extractBearerToken prioritizes Authorization Bearer header over cookies", () => {
  const fromHeader = extractBearerToken(
    { authorization: "Bearer hdr.tok.en" },
    { StudentToken: "cookie.tok.en" }
  );
  assert.strictEqual(fromHeader, "hdr.tok.en");

  const fromCookie = extractBearerToken({}, { StudentToken: "cookie.tok.en" }, "StudentToken");
  assert.strictEqual(fromCookie, "cookie.tok.en");
});

runTest("decodeJwtClaimsUnsafe & isTokenExpired inspect exp claim accurately", () => {
  const payload = Buffer.from(JSON.stringify({ id: "u1", exp: 1800000000 })).toString("base64url");
  const fakeJwt = `hdr.${payload}.sig`;
  const claims = decodeJwtClaimsUnsafe(fakeJwt);
  assert.strictEqual(claims.id, "u1");
  assert.strictEqual(isTokenExpired(fakeJwt, 1700000000), false);
  assert.strictEqual(isTokenExpired(fakeJwt, 1900000000), true);
});

runTest("gracefulPayloadGuard returns 413 when Content-Length exceeds threshold", () => {
  assert.strictEqual(normalizeByteLimit(-10), 2 * 1024 * 1024);
  const guard = gracefulPayloadGuard({ maxBytes: 1024 });

  let status = 200;
  let jsonBody = null;
  let nextCalled = false;

  const res = {
    status: (code) => {
      status = code;
      return res;
    },
    json: (body) => {
      jsonBody = body;
      return res;
    },
  };

  guard({ originalUrl: "/api/assignment/submit", headers: { "content-length": "4096" } }, res, () => {
    nextCalled = true;
  });

  assert.strictEqual(nextCalled, false);
  assert.strictEqual(status, 413);
  assert.strictEqual(jsonBody.success, false);
});

runTest("gracefulPayloadGuard bypasses large media upload routes like /api/notes", () => {
  const guard = gracefulPayloadGuard({ maxBytes: 1024 });
  let nextCalled = false;
  guard({ originalUrl: "/api/notes/upload", headers: { "content-length": "5000000" } }, {}, () => {
    nextCalled = true;
  });
  assert.strictEqual(nextCalled, true);
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
process.exit(failed > 0 ? 1 : 0);
