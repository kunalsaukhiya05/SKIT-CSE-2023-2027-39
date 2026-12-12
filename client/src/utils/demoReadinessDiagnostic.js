/**
 * demoReadinessDiagnostic.js
 * Pre-demo diagnostic helper verifying backend reachability, auth token state,
 * network tier, and browser localStorage headroom before faculty/jury presentation.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

import api from "./api";
import { getBufferedTelemetryCount } from "./bandwidthTelemetryReporter";

/**
 * Run lightweight pre-demo checks against backend health endpoint and client runtime.
 */
export async function runDemoReadinessCheck() {
  const start = typeof performance !== "undefined" ? performance.now() : Date.now();
  let apiReachable = false;
  let apiRttMs = null;

  try {
    await api.get("api/health/ping", { timeout: 5000 });
    const end = typeof performance !== "undefined" ? performance.now() : Date.now();
    apiReachable = true;
    apiRttMs = Math.round(end - start);
  } catch {
    apiReachable = false;
  }

  const hasStudentToken = Boolean(localStorage.getItem("StudentToken"));
  const hasTeacherToken = Boolean(localStorage.getItem("TeacherToken"));
  const connection =
    typeof navigator !== "undefined"
      ? navigator.connection || navigator.mozConnection || null
      : null;

  return {
    checkedAt: new Date().toISOString(),
    apiReachable,
    apiRttMs,
    authState: hasTeacherToken ? "teacher" : hasStudentToken ? "student" : "guest",
    effectiveNetwork: connection?.effectiveType || "unknown",
    online: typeof navigator !== "undefined" ? navigator.onLine !== false : true,
    pendingTelemetrySamples: getBufferedTelemetryCount(),
  };
}
