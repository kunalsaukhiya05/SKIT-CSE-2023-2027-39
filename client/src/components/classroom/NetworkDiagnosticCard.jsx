// client/src/components/classroom/NetworkDiagnosticCard.jsx
// Week 16 — Interactive network diagnostic card with rural latency gauge
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

import React, { useState } from "react";
import { runNetworkBenchmark } from "../../utils/ruralNetworkBenchmark";

export default function NetworkDiagnosticCard({ baseUrl = "" }) {
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const executeTest = async () => {
    setTesting(true);
    setError(null);
    try {
      const benchmark = await runNetworkBenchmark(baseUrl);
      setResult(benchmark);
    } catch (err) {
      setError("Diagnostic test failed. Verify server connectivity.");
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 max-w-sm space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-800 flex items-center gap-2">
          <span>📡</span> Network Diagnostics
        </h3>
        {result && (
          <span
            className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${result.classification.color} text-white`}
          >
            {result.classification.label}
          </span>
        )}
      </div>

      <p className="text-xs text-gray-500">
        Run real-time multi-probe latency and jitter diagnostics optimized for rural 2G/3G connections.
      </p>

      {/* Metrics Display */}
      {result && (
        <div className="grid grid-cols-2 gap-3 bg-gray-50 p-3 rounded-xl">
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-semibold">Mean Latency</p>
            <p className="text-lg font-bold text-gray-800">
              {result.meanRtt !== null ? `${result.meanRtt} ms` : "—"}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-semibold">Jitter</p>
            <p className="text-lg font-bold text-gray-800">
              {result.jitter !== null ? `±${result.jitter} ms` : "—"}
            </p>
          </div>
          <div className="col-span-2 border-t border-gray-200 pt-2">
            <p className="text-xs text-gray-600">
              <strong>Recommendation:</strong>{" "}
              {result.classification.recommendedMode === "audio-only"
                ? "Low Bandwidth detected. Switch video off to save quota."
                : result.classification.recommendedMode === "offline-cached"
                ? "Connection lost. Using offline local queue."
                : "Connection stable for live classroom stream."}
            </p>
          </div>
        </div>
      )}

      {error && <p className="text-xs text-red-500">{error}</p>}

      {/* Action Button */}
      <button
        onClick={executeTest}
        disabled={testing}
        className="w-full py-2 px-4 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white transition disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {testing ? (
          <>
            <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Testing Connection…
          </>
        ) : (
          "⚡ Run Network Diagnostics"
        )}
      </button>
    </div>
  );
}
