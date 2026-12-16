// client/src/utils/releaseChecklistHelper.js
// Week 19 — Release readiness checklist helper for final sprint sign-off
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

export const DEFAULT_RELEASE_ITEMS = [
  { id: "env", label: "Verify production VITE_BASE_URL is configured", done: false },
  { id: "build", label: "Confirm client production build passes with no errors", done: false },
  { id: "api", label: "Verify /api/health and /api/health/ping respond 200 OK", done: false },
  { id: "auth", label: "Smoke-test Student and Teacher login/logout flows", done: false },
  { id: "offline", label: "Confirm offline queues persist and clear cleanly", done: false },
];

/**
 * Computes completion percentage and counts for a release checklist.
 * @param {Array<{ id: string, label: string, done: boolean }>} items
 */
export function getChecklistProgress(items = DEFAULT_RELEASE_ITEMS) {
  const total = items.length;
  const completed = items.filter((item) => item.done).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { total, completed, percent, ready: total > 0 && completed === total };
}
