// client/src/utils/buildHealthReport.js
// Week 21 — Builds a compact QA & deployment health summary for handover logs
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

/**
 * Aggregates smoke check and admin probe results into a single status summary.
 * @param {{ smoke?: { passed: boolean, checks?: Array }, adminProbe?: { passed: boolean, passedCount?: number, total?: number } }} data
 */
export function buildHealthSummary({ smoke, adminProbe } = {}) {
  const sections = [];

  if (smoke) {
    const passed = (smoke.checks || []).filter((c) => c.passed).length;
    const total = (smoke.checks || []).length;
    sections.push({ section: "Client Smoke", passed: Boolean(smoke.passed), score: `${passed}/${total}` });
  }

  if (adminProbe) {
    sections.push({
      section: "Admin Endpoints",
      passed: Boolean(adminProbe.passed),
      score: `${adminProbe.passedCount ?? 0}/${adminProbe.total ?? 0}`,
    });
  }

  const allPassed = sections.length > 0 && sections.every((s) => s.passed);
  return {
    overall: allPassed ? "READY" : "NEEDS_ATTENTION",
    generatedAt: new Date().toISOString(),
    sections,
  };
}
