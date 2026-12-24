/**
 * verifyDeploymentDb.js
 * Pre-deployment database verification runner for GyaanSetu.
 * Executes schema validation, data integrity checks, concurrent stress benchmarks,
 * and audits all registered compound indexes before production release.
 * Week 17 — Manish Regar | Remote Classroom for Rural Colleges
 */

const { execFileSync } = require("child_process");
const path = require("path");
const { getRegisteredSchemaIndexes } = require("../utils/dbIndexManager");

const TEST_SUITES = [
  "../tests/schemaValidation.test.js",
  "../tests/dataIntegrity.test.js",
  "../tests/queryStressBenchmark.test.js",
  "../tests/dataCleanup.test.js",
  "../tests/dbBackupAndStats.test.js",
  "../tests/projectionsAndGlossary.test.js",
];

function runPreDeploymentChecks() {
  console.log("=========================================================");
  console.log("  GyaanSetu Pre-Deployment Database Verification Runner  ");
  console.log("=========================================================");

  for (const relPath of TEST_SUITES) {
    const absPath = path.resolve(__dirname, relPath);
    execFileSync(process.execPath, [absPath], { stdio: "inherit" });
  }

  const indexAudit = getRegisteredSchemaIndexes();
  const totalIndexes = indexAudit.reduce((sum, item) => sum + item.indexes.length, 0);

  console.log("=== Registered Schema Index Summary ===");
  for (const item of indexAudit) {
    console.log(`  - ${item.collection}: ${item.indexes.length} index(es)`);
  }
  console.log(`\nTotal verified indexes across ${indexAudit.length} collections: ${totalIndexes}`);
  console.log("[READY] All database pre-deployment checks passed.\n");
}

runPreDeploymentChecks();
