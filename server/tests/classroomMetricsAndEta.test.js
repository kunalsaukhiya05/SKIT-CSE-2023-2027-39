/**
 * classroomMetricsAndEta.test.js
 * Unit tests verifying classroomMetricsAggregator summary math and ruralCompressionHelper boundaries.
 *
 * Author: Kunal Saukhiya | Sprint 6
 */

const assert = require("assert");
const {
  computeSafePercentage,
  summarizeClassroomSession,
} = require("../utils/classroomMetricsAggregator");
const {
  getRecommendedChunkSize,
  computeBandwidthSavings,
} = require("../utils/ruralCompressionHelper");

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

console.log("\n=== Running Classroom Metrics & Rural Bandwidth Suite ===\n");

runTest("computeSafePercentage handles zero denominators and rounds to 1 decimal", () => {
  assert.strictEqual(computeSafePercentage(5, 0), 0);
  assert.strictEqual(computeSafePercentage(3, 4), 75);
  assert.strictEqual(computeSafePercentage(2, 3), 66.7);
});

runTest("summarizeClassroomSession computes attendanceRate and lowBandwidthRatio", () => {
  const summary = summarizeClassroomSession({
    attendanceRecords: [
      { status: "present" },
      { status: "Present" },
      { status: "absent" },
      { status: "present" },
    ],
    telemetrySamples: [
      { effectiveType: "2g", rttMs: 620 },
      { effectiveType: "4g", rttMs: 85 },
      { effectiveType: "3g", rttMs: 500 },
      { effectiveType: "4g", rttMs: 60 },
    ],
  });

  assert.strictEqual(summary.totalStudents, 4);
  assert.strictEqual(summary.presentCount, 3);
  assert.strictEqual(summary.attendanceRate, 75);
  assert.strictEqual(summary.lowBandwidthCount, 2);
  assert.strictEqual(summary.lowBandwidthRatio, 50);
});

runTest("ruralCompressionHelper handles oversized compressed inputs safely", () => {
  const res = computeBandwidthSavings(500, 700);
  assert.strictEqual(res.savedBytes, 0);
  assert.strictEqual(res.savingsPercent, 0);
  assert.strictEqual(getRecommendedChunkSize("slow-2g"), 8192);
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
process.exit(failed > 0 ? 1 : 0);
