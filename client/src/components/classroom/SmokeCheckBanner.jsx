// client/src/components/classroom/SmokeCheckBanner.jsx
// Week 18 — Lightweight QA banner displaying deployment smoke check status
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

import React from "react";
import useSmokeCheck from "../../hooks/useSmokeCheck";

export default function SmokeCheckBanner({ baseUrl }) {
  const { report, running, error, runChecks, reset } = useSmokeCheck(baseUrl);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-gray-800">Deployment Smoke Check</h4>
          <p className="text-xs text-gray-500">Quick probe for env config, storage, and API ping.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={runChecks}
            disabled={running}
            className="text-xs px-3 py-1.5 rounded-lg bg-teal-600 text-white hover:bg-teal-700 disabled:opacity-50 transition"
          >
            {running ? "Running…" : "Run Check"}
          </button>
          {report && (
            <button
              onClick={reset}
              className="text-xs px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      {report && (
        <ul className="space-y-1 text-xs">
          {report.checks.map((check) => (
            <li key={check.name} className="flex items-center justify-between py-1 border-t border-gray-100">
              <span className="font-medium text-gray-700">{check.name}</span>
              <span className={check.passed ? "text-green-700 font-semibold" : "text-red-600 font-semibold"}>
                {check.passed ? "PASS" : "FAIL"} — {check.detail}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
