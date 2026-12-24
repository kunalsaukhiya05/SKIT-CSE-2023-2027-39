/**
 * projectionsAndGlossary.test.js
 * Unit tests for bounded pagination, low-bandwidth field projections,
 * demo fixtures, and bilingual offline glossary fallback.
 * Manish Regar | Remote Classroom for Rural Colleges
 */

const assert = require("assert");
const { PROJECTION_PRESETS, parsePagination } = require("../utils/queryProjectionHelper");
const { buildDemoFixtures } = require("../scripts/seedDemoData");
const { getIntelligentFallback, HINDI_ACADEMIC_GLOSSARY } = require("../utils/geminiClient");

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

console.log("\n=== Running Projections, Fixtures & Offline Glossary Suite ===\n");

test("parsePagination clamps negative pages and excessive limits safely", () => {
  const res1 = parsePagination(-3, 500, 50);
  assert.deepStrictEqual(res1, { page: 1, limit: 50, skip: 0 });

  const res2 = parsePagination("3", "15", 50);
  assert.deepStrictEqual(res2, { page: 3, limit: 15, skip: 30 });
});

test("PROJECTION_PRESETS exposes slim field projections for core models", () => {
  assert.ok(PROJECTION_PRESETS.NOTE_CATALOG_FIELDS.includes("title"));
  assert.ok(PROJECTION_PRESETS.CLASS_LIST_FIELDS.includes("lowBandwidthMode"));
});

test("buildDemoFixtures produces valid teacher, student, classroom, and note payloads", () => {
  const fixtures = buildDemoFixtures();
  assert.ok(fixtures.classroom.lowBandwidthMode);
  assert.strictEqual(fixtures.classroom.students.length, 1);
  assert.ok(fixtures.sampleNote.isLowBandwidthOptimized);
});

test("getIntelligentFallback resolves Hindi/Hinglish glossary terms offline", () => {
  assert.ok(HINDI_ACADEMIC_GLOSSARY.samikaran);
  const reply = getIntelligentFallback("samikaran kaise solve karein?", "Mathematics");
  assert.ok(reply.includes("GyaanSetu Offline Bilingual Aid"));
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) process.exit(1);
