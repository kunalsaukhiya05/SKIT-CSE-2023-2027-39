// client/src/utils/adminSmokeHelper.js
// Week 21 — Admin dashboard & integration endpoint inventory for QA checks
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

export const ADMIN_QA_ENDPOINTS = [
  { key: "health", method: "GET", path: "/api/health", expectedStatuses: [200, 503] },
  { key: "ping", method: "GET", path: "/api/health/ping", expectedStatuses: [200] },
  { key: "admin_guard", method: "GET", path: "/api/admin/stats", expectedStatuses: [401, 403] },
  { key: "classes", method: "GET", path: "/api/class/all-classes", expectedStatuses: [200] },
];

/**
 * Evaluates whether an HTTP status code matches expected QA behavior.
 * @param {{ expectedStatuses: number[] }} endpoint
 * @param {number} actualStatus
 */
export function isExpectedStatus(endpoint, actualStatus) {
  return Array.isArray(endpoint?.expectedStatuses) && endpoint.expectedStatuses.includes(actualStatus);
}

/**
 * Probes configured admin/integration endpoints and returns structured pass/fail entries.
 * @param {string} baseUrl
 */
export async function probeAdminEndpoints(baseUrl = "") {
  const cleanBase = (baseUrl || "").replace(/\/+$/, "");
  const results = [];

  for (const ep of ADMIN_QA_ENDPOINTS) {
    const start = performance.now();
    try {
      const resp = await fetch(`${cleanBase}${ep.path}`, { method: ep.method, cache: "no-store" });
      const latencyMs = Math.round(performance.now() - start);
      results.push({
        name: ep.key,
        path: ep.path,
        status: resp.status,
        latencyMs,
        passed: isExpectedStatus(ep, resp.status),
      });
    } catch (err) {
      results.push({
        name: ep.key,
        path: ep.path,
        status: 0,
        latencyMs: Math.round(performance.now() - start),
        passed: false,
        error: err?.message || "Network error",
      });
    }
  }

  return {
    passed: results.every((r) => r.passed),
    total: results.length,
    passedCount: results.filter((r) => r.passed).length,
    results,
    checkedAt: new Date().toISOString(),
  };
}
