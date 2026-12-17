import { useState, useEffect, useCallback } from "react";

/**
 * useNetworkStatus.js
 * Unified React hook exposing real-time online state, effective network tier (2g/3g/4g),
 * downlink estimate, and data-saver flag across student and teacher portals.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

function readSnapshot() {
  const online = typeof navigator !== "undefined" ? navigator.onLine !== false : true;
  const conn =
    typeof navigator !== "undefined"
      ? navigator.connection || navigator.mozConnection || navigator.webkitConnection || null
      : null;

  return {
    online,
    effectiveType: conn?.effectiveType || "unknown",
    downlinkMbps: typeof conn?.downlink === "number" ? Number(conn.downlink.toFixed(2)) : null,
    rttMs: typeof conn?.rtt === "number" ? conn.rtt : null,
    saveData: Boolean(conn?.saveData),
  };
}

export function useNetworkStatus() {
  const [status, setStatus] = useState(() => readSnapshot());

  const refresh = useCallback(() => {
    setStatus(readSnapshot());
  }, []);

  useEffect(() => {
    window.addEventListener("online", refresh);
    window.addEventListener("offline", refresh);

    const conn =
      typeof navigator !== "undefined"
        ? navigator.connection || navigator.mozConnection || navigator.webkitConnection || null
        : null;

    if (conn && typeof conn.addEventListener === "function") {
      conn.addEventListener("change", refresh);
    }

    return () => {
      window.removeEventListener("online", refresh);
      window.removeEventListener("offline", refresh);
      if (conn && typeof conn.removeEventListener === "function") {
        conn.removeEventListener("change", refresh);
      }
    };
  }, [refresh]);

  return {
    ...status,
    isSlowConnection:
      !status.online ||
      status.saveData ||
      status.effectiveType === "slow-2g" ||
      status.effectiveType === "2g",
    refresh,
  };
}

export default useNetworkStatus;
