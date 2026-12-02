// client/src/hooks/useSmokeCheck.js
// Week 17 — React hook for running client deployment smoke checks
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

import { useState, useCallback } from "react";
import { runDeploymentSmokeChecks } from "../utils/deploymentSmokeCheck";

/**
 * useSmokeCheck — manages execution state for deployment readiness probes.
 * @param {string} [baseUrl]
 */
export default function useSmokeCheck(baseUrl) {
  const [report, setReport] = useState(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState(null);

  const runChecks = useCallback(async () => {
    setRunning(true);
    setError(null);
    try {
      const result = await runDeploymentSmokeChecks(baseUrl);
      setReport(result);
      return result;
    } catch (err) {
      setError(err?.message || "Smoke check execution failed");
      return null;
    } finally {
      setRunning(false);
    }
  }, [baseUrl]);

  const reset = useCallback(() => {
    setReport(null);
    setError(null);
  }, []);

  return { report, running, error, runChecks, reset };
}
