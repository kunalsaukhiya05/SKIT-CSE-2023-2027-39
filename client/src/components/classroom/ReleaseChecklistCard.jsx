// client/src/components/classroom/ReleaseChecklistCard.jsx
// Week 20 — Interactive release readiness checklist card for QA sign-off
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

import React from "react";
import useReleaseChecklist from "../../hooks/useReleaseChecklist";

export default function ReleaseChecklistCard() {
  const { items, progress, toggleItem, resetChecklist } = useReleaseChecklist();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 max-w-md space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-800">Release Checklist</h3>
        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${progress.ready ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
          {progress.completed}/{progress.total} ({progress.percent}%)
        </span>
      </div>

      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => toggleItem(item.id)}
              className="mt-1 accent-teal-600"
            />
            <span className={item.done ? "line-through text-gray-400" : ""}>{item.label}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={resetChecklist}
        className="text-xs px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
      >
        Reset Checklist
      </button>
    </div>
  );
}
