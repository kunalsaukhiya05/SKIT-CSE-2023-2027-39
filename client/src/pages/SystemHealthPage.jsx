// client/src/pages/SystemHealthPage.jsx
// Week 16 — System health, diagnostics telemetry, and offline queue audit page
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

import React, { useState, useEffect } from "react";
import NetworkDiagnosticCard from "../components/classroom/NetworkDiagnosticCard";
import RuralBandwidthBadge from "../components/classroom/RuralBandwidthBadge";
import { auditOfflineQueues, purgeCorruptedQueue } from "../utils/offlineQueueValidator";
import { estimateRuralDownload } from "../utils/ruralDownloadEstimator";
import useNetworkStatus from "../hooks/useNetworkStatus";
import api from "../utils/api";

export default function SystemHealthPage() {
  const [serverHealth, setServerHealth] = useState(null);
  const [loadingHealth, setLoadingHealth] = useState(false);
  const [queueAudit, setQueueAudit] = useState(null);
  const { effectiveType } = useNetworkStatus();
  const samplePackEta = estimateRuralDownload(1500000, effectiveType);

  const fetchServerHealth = async () => {
    setLoadingHealth(true);
    try {
      const resp = await api.get("api/health");
      setServerHealth(resp.data);
    } catch (err) {
      setServerHealth({
        status: "offline",
        database: { status: "unreachable" },
        error: "Backend API is unreachable",
      });
    } finally {
      setLoadingHealth(false);
    }
  };

  const runQueueAudit = () => {
    const report = auditOfflineQueues();
    setQueueAudit(report);
  };

  useEffect(() => {
    fetchServerHealth();
    runQueueAudit();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Health & Telemetry Diagnostics</h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitor rural classroom service integrity, API latency, and offline queue health.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <RuralBandwidthBadge />
          <span className="text-[11px] text-gray-400">
            1.5 MB lecture pack ETA: {samplePackEta.etaLabel}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Server & Database Health */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-gray-800 flex items-center gap-2">
              <span>🖥️</span> Backend Service
            </h3>
            {serverHealth && (
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                  serverHealth.status === "healthy"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {serverHealth.status?.toUpperCase()}
              </span>
            )}
          </div>

          {loadingHealth && <p className="text-xs text-gray-400">Inspecting server status…</p>}

          {serverHealth && !loadingHealth && (
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400">Database (MongoDB):</span>
                <span className="font-semibold text-gray-800">
                  {serverHealth.database?.status} {serverHealth.database?.pingMs ? `(${serverHealth.database.pingMs}ms)` : ""}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400">Response Latency:</span>
                <span className="font-semibold text-gray-800">
                  {serverHealth.responseTimeMs ? `${serverHealth.responseTimeMs} ms` : "—"}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-400">Heap Used:</span>
                <span className="font-semibold text-gray-800">
                  {serverHealth.memory?.heapUsedMb ? `${serverHealth.memory.heapUsedMb} MB` : "—"}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400">Server Uptime:</span>
                <span className="font-semibold text-gray-800">
                  {serverHealth.system?.uptimeSec ? `${Math.floor(serverHealth.system.uptimeSec / 60)} mins` : "—"}
                </span>
              </div>
            </div>
          )}

          <button
            onClick={fetchServerHealth}
            className="w-full py-2 rounded-xl text-xs font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
          >
            🔄 Refresh Server Status
          </button>
        </div>

        {/* Card 2: Network Latency Benchmark Card */}
        <NetworkDiagnosticCard baseUrl={import.meta.env.VITE_BASE_URL || ""} />

        {/* Card 3: Offline Queue Health */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-gray-800 flex items-center gap-2">
              <span>📦</span> Offline Queues
            </h3>
            {queueAudit && (
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                  queueAudit.healthy
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {queueAudit.healthy ? "QUEUES HEALTHY" : "ATTENTION"}
              </span>
            )}
          </div>

          <p className="text-xs text-gray-500">
            Validates local browser queues storing student submissions, attendance records, and cached notes.
          </p>

          {queueAudit && (
            <div className="space-y-2 text-xs text-gray-600 bg-gray-50 p-3 rounded-xl">
              <div className="flex justify-between">
                <span>Total Pending Sync:</span>
                <span className="font-bold text-gray-800">{queueAudit.totalPending} items</span>
              </div>
              <div className="flex justify-between">
                <span>Corrupted Records:</span>
                <span className={`font-bold ${queueAudit.corruptedCount > 0 ? "text-red-600" : "text-green-600"}`}>
                  {queueAudit.corruptedCount}
                </span>
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={runQueueAudit}
              className="flex-1 py-2 rounded-xl text-xs font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
            >
              Auditing Queues
            </button>
            {queueAudit?.corruptedCount > 0 && (
              <button
                onClick={() => {
                  purgeCorruptedQueue("SUBMISSIONS");
                  purgeCorruptedQueue("ATTENDANCE");
                  runQueueAudit();
                }}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition"
              >
                Purge Broken
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
