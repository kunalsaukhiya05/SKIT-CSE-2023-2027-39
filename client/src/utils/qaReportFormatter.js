// client/src/utils/qaReportFormatter.js
// Week 20 — Formats QA checklist and smoke check results into markdown summaries
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

/**
 * Formats an array of check objects into a markdown bullet list.
 * @param {Array<{ name: string, passed: boolean, detail?: string }>} checks
 * @returns {string}
 */
export function formatChecksAsMarkdown(checks = []) {
  if (!Array.isArray(checks) || checks.length === 0) {
    return "_No checks recorded._";
  }

  return checks
    .map((c) => {
      const badge = c.passed ? "[PASS]" : "[FAIL]";
      const detail = c.detail ? ` — ${c.detail}` : "";
      return `- ${badge} **${c.name}**${detail}`;
    })
    .join("\n");
}
