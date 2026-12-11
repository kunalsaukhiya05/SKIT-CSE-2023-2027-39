# Week 18 — Deployment Readiness & Integration QA Notes

**Period:** 5 Dec 2026 – 11 Dec 2026  
**Owner:** Rishabh Jain (Testing & Deployment — SKIT CSE 2023-2027 Group 39)

## Completed Checks
- Added `server/tests/analyticsLeaderboard.test.js` covering analytics, gradebook, and CSV export utility exports.
- Added `server/tests/healthCheck.test.js` verifying `/api/health/ping` latency estimate payload.
- Added `client/src/utils/e2eRouteAudit.js` with the core route inventory for QA coverage tracking.
- Added `client/src/components/classroom/SmokeCheckBanner.jsx` for one-click client smoke checks.

## Pre-Deployment Checklist
- [x] Verify `server/tests/healthCheck.test.js` passes cleanly.
- [x] Confirm core routes map to existing pages in `client/src/App.jsx`.
- [ ] Configure production `VITE_BASE_URL` and SMTP credentials before live rollout.
