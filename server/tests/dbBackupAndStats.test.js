/**
 * dbBackupAndStats.test.js
 * Unit tests for institutional collection backup snapshots, manifest checksums,
 * and chatbot analytics controller exports.
 * Manish Regar | Remote Classroom for Rural Colleges
 */

const assert = require("assert");
const {
  computeSnapshotChecksum,
  createCollectionSnapshot,
  buildBackupManifest,
} = require("../utils/dbBackupExporter");
const chatbotController = require("../contollers/chatbot.controller");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}: ${err.message}`);
    failed++;
  }
}

console.log("\n=== Running DB Backup & Chatbot Analytics Suite ===\n");

test("createCollectionSnapshot generates deterministic SHA-256 checksum and count", () => {
  const docs = [{ _id: "1", subject: "DBMS" }, { _id: "2", subject: "OS" }];
  const snap = createCollectionSnapshot("Note", docs);
  assert.strictEqual(snap.collection, "Note");
  assert.strictEqual(snap.recordCount, 2);
  assert.strictEqual(snap.checksum, computeSnapshotChecksum(JSON.stringify(docs)));
});

test("buildBackupManifest aggregates totalRecords across collections", () => {
  const s1 = createCollectionSnapshot("Class", [{ _id: "c1" }]);
  const s2 = createCollectionSnapshot("Attendance", [{ _id: "a1" }, { _id: "a2" }]);
  const manifest = buildBackupManifest([s1, s2]);
  assert.strictEqual(manifest.collectionCount, 2);
  assert.strictEqual(manifest.totalRecords, 3);
  assert.strictEqual(manifest.collections.length, 2);
});

test("chatbotController exports getChatbotUsageStats handler", () => {
  assert.strictEqual(typeof chatbotController.getChatbotUsageStats, "function");
  assert.strictEqual(typeof chatbotController.getCurriculumSubjects, "function");
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) process.exit(1);
