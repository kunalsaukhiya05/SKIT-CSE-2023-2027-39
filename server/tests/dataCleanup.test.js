/**
 * dataCleanup.test.js
 * Unit tests for production data sanitization & orphaned reference cleanup helpers.
 * Week 18 — Manish Regar | Remote Classroom for Rural Colleges
 */

const assert = require("assert");
const mongoose = require("mongoose");
const {
  deduplicateObjectIds,
  normalizeSubjectLabel,
  findOrphanedReferences,
} = require("../utils/dataSanitizerCleanup");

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

console.log("\n=== Running Data Cleanup & Sanitization Verification Suite ===\n");

runTest("deduplicateObjectIds removes duplicate student IDs preserving order", () => {
  const id1 = new mongoose.Types.ObjectId();
  const id2 = new mongoose.Types.ObjectId();
  const result = deduplicateObjectIds([id1, id2, new mongoose.Types.ObjectId(id1.toString()), null]);
  assert.strictEqual(result.length, 2);
  assert.strictEqual(result[0].toString(), id1.toString());
  assert.strictEqual(result[1].toString(), id2.toString());
});

runTest("normalizeSubjectLabel trims and collapses whitespace safely", () => {
  assert.strictEqual(normalizeSubjectLabel("  Computer   Science  "), "Computer Science");
  assert.strictEqual(normalizeSubjectLabel("   "), "General");
  assert.strictEqual(normalizeSubjectLabel(null), "General");
});

runTest("findOrphanedReferences detects invalid or missing parent classIds", () => {
  const validClassId = new mongoose.Types.ObjectId();
  const missingClassId = new mongoose.Types.ObjectId();
  const validSet = new Set([validClassId.toString()]);

  const records = [
    { _id: "r1", classId: validClassId },
    { _id: "r2", classId: missingClassId },
    { _id: "r3", classId: "not-an-objectid" },
  ];

  const orphaned = findOrphanedReferences(records, validSet, "classId");
  assert.strictEqual(orphaned.length, 2);
  assert.deepStrictEqual(
    orphaned.map((r) => r._id),
    ["r2", "r3"]
  );
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) process.exit(1);
