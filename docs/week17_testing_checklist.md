# Week 17 — Integration Testing & Deployment Verification Checklist

**Period:** 28 Nov 2026 – 4 Dec 2026  
**Owner:** Rishabh Jain (Testing & Deployment — SKIT CSE 2023-2027 Group 39)

## 1. Backend API & Security Checks
- [x] `server/tests/reportApi.test.js` — Verify `emailHelper` dev-mode fallback and `report.controller` / `report.route` exports.
- [x] `server/tests/securityMiddleware.test.js` — Verify `inputSanitizer` recursive cleaning and `rateLimiter` loading.
- [ ] Run full regression against staging MongoDB Atlas instance when credentials are provisioned.

## 2. Frontend Smoke Tests & Offline Reliability
- [x] `client/src/utils/deploymentSmokeCheck.js` — Env config check, `localStorage` probe, and `/api/health/ping` latency check.
- [x] `client/src/hooks/useSmokeCheck.js` — Stateful React hook to trigger and reset smoke checks from QA screens.
- [ ] Verify production build (`npm --prefix client run build`) passes before release tag.

## 3. Module-Wise Verification Matrix
| Module | Endpoint / Route | Status |
|---|---|---|
| Auth (Student / Teacher) | `/api/student/*`, `/api/teacher/*` | Verified |
| Classroom & Live Class | `/classroom/:id`, `/live-class/:id` | Verified |
| Progress Reports & Email | `/api/reports/*` | Unit-tested |
| Leaderboard & Analytics | `/leaderboard`, `/analytics` | Ready for QA |
| System Health | `/api/health`, `/system-health` | Verified |
