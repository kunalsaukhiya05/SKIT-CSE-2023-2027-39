// client/src/utils/e2eRouteAudit.js
// Week 18 — Core client route inventory for QA & deployment verification
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

export const CORE_APP_ROUTES = [
  { path: "/", role: "public", label: "Home" },
  { path: "/login", role: "public", label: "Student Login" },
  { path: "/teacher-login", role: "public", label: "Teacher Login" },
  { path: "/student-dashboard", role: "student", label: "Student Dashboard" },
  { path: "/teacher-dashboard", role: "teacher", label: "Teacher Dashboard" },
  { path: "/classroom/:id", role: "authenticated", label: "Classroom" },
  { path: "/live-class/:id", role: "authenticated", label: "Live Class Room" },
  { path: "/leaderboard", role: "authenticated", label: "Leaderboard" },
  { path: "/analytics", role: "teacher", label: "Analytics Dashboard" },
  { path: "/notifications", role: "authenticated", label: "Notifications" },
  { path: "/system-health", role: "public", label: "System Health" },
];

/**
 * Returns routes filtered by user role.
 * @param {"public"|"student"|"teacher"|"authenticated"} [role]
 */
export function getRoutesByRole(role) {
  if (!role) return CORE_APP_ROUTES;
  return CORE_APP_ROUTES.filter((route) => route.role === role);
}

/**
 * Summarizes route counts grouped by access role for QA reports.
 */
export function summarizeRouteCoverage() {
  return CORE_APP_ROUTES.reduce((acc, route) => {
    acc[route.role] = (acc[route.role] || 0) + 1;
    return acc;
  }, {});
}
