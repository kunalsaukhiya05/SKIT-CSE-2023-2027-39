import React, { useState, useEffect } from "react";
import { getBufferedTelemetryCount, flushTelemetryBuffer } from "../../utils/bandwidthTelemetryReporter";
import useAdaptiveMediaPreset from "../../hooks/useAdaptiveMediaPreset";

/**
 * OfflineStatusRibbon.jsx
 * Non-intrusive connectivity & offline-sync indicator for rural classrooms.
 * Displays automatically when offline or when queued telemetry/sync items await upload.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */
export default function OfflineStatusRibbon() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine !== false : true
  );
  const [queuedCount, setQueuedCount] = useState(() => getBufferedTelemetryCount());
  const [flushing, setFlushing] = useState(false);
  const { preset, effectiveType } = useAdaptiveMediaPreset();

  useEffect(() => {
    const refreshQueue = () => setQueuedCount(getBufferedTelemetryCount());

    const handleOnline = async () => {
      setIsOnline(true);
      await flushTelemetryBuffer();
      refreshQueue();
    };

    const handleOffline = () => {
      setIsOnline(false);
      refreshQueue();
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    const timer = setInterval(refreshQueue, 10000);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      clearInterval(timer);
    };
  }, []);

  const handleManualSync = async () => {
    setFlushing(true);
    try {
      await flushTelemetryBuffer();
      setQueuedCount(getBufferedTelemetryCount());
    } finally {
      setFlushing(false);
    }
  };

  // Remain completely hidden during normal online browsing when queue is clear
  if (isOnline && queuedCount === 0) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-xl px-4 py-2.5 text-xs font-medium shadow-lg border transition-all ${
        isOnline
          ? "bg-amber-50 border-amber-200 text-amber-900"
          : "bg-rose-50 border-rose-200 text-rose-900"
      }`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          isOnline ? "bg-amber-500 animate-pulse" : "bg-rose-500"
        }`}
      />
      <span>
        {isOnline
          ? `Online (${effectiveType.toUpperCase()} · ${preset.label}) — ${queuedCount} pending item(s)`
          : "Offline Mode Active — Changes queued locally for sync"}
      </span>
      {isOnline && queuedCount > 0 && (
        <button
          type="button"
          onClick={handleManualSync}
          disabled={flushing}
          className="ml-1 rounded-md bg-amber-600 px-2.5 py-1 text-white hover:bg-amber-700 disabled:opacity-60"
        >
          {flushing ? "Syncing..." : "Sync Now"}
        </button>
      )}
    </div>
  );
}
