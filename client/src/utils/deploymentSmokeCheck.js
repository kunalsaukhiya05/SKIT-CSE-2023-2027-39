// client/src/utils/deploymentSmokeCheck.js
// Week 17 — Client-side deployment smoke test runner
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const REQUIRED_ENV_KEYS = ["VITE_BASE_URL"];

/**
 * Checks whether required Vite environment variables are configured.
 * @returns {{ name: string, passed: boolean, detail: string }}
 */
export function checkRequiredEnv() {
  const missing = REQUIRED_ENV_KEYS.filter((key) => !import.meta.env?.[key]);
  return {
    name: "Environment Config",
    passed: missing.length === 0,
    detail:
      missing.length === 0
        ? "All required env keys are set"
        : `Missing: ${missing.join(", ")}`,
  };
}

/**
 * Verifies browser localStorage read/write access for offline queues.
 * @returns {{ name: string, passed: boolean, detail: string }}
 */
export function checkLocalStorage() {
  const probeKey = "__gyaansetu_smoke_probe__";
  try {
    localStorage.setItem(probeKey, "ok");
    const value = localStorage.getItem(probeKey);
    localStorage.removeItem(probeKey);
    return {
      name: "LocalStorage Access",
      passed: value === "ok",
      detail: value === "ok" ? "Read/write available" : "Read mismatch",
    };
  } catch (err) {
    return {
      name: "LocalStorage Access",
      passed: false,
      detail: err.message || "Storage unavailable",
    };
  }
}

/**
 * Probes the backend /api/health/ping endpoint for deployment reachability.
 * @param {string} [baseUrl]
 * @returns {Promise<{ name: string, passed: boolean, detail: string }>}
 */
export async function checkApiPing(baseUrl = import.meta.env?.VITE_BASE_URL || "") {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const url = `${cleanBase}/api/health/ping?t=${Date.now()}`;
  const start = performance.now();

  try {
    const resp = await fetch(url, { method: "GET", cache: "no-store" });
    const latency = Math.round(performance.now() - start);
    return {
      name: "API Health Ping",
      passed: resp.ok,
      detail: resp.ok ? `200 OK (${latency} ms)` : `HTTP ${resp.status}`,
    };
  } catch (err) {
    return {
      name: "API Health Ping",
      passed: false,
      detail: err.message || "Unreachable",
    };
  }
}

/**
 * Runs all client deployment smoke checks in sequence.
 * @param {string} [baseUrl]
 * @returns {Promise<{ passed: boolean, checks: Array, ranAt: string }>}
 */
export async function runDeploymentSmokeChecks(baseUrl) {
  const envCheck = checkRequiredEnv();
  const storageCheck = checkLocalStorage();
  const pingCheck = await checkApiPing(baseUrl);
  const checks = [envCheck, storageCheck, pingCheck];

  return {
    passed: checks.every((c) => c.passed),
    checks,
    ranAt: new Date().toISOString(),
  };
}
