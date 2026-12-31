# GyaanSetu — Live Demo & Verification Runbook

> **Team**: SKIT-CSE-2023-2027-39 (Kunal Saukhiya, Rishabh Jain, Manish Kumar, Manish Regar)  
> **Updated**: December 31, 2026 (Sprint 6 Rural Resilience, QA & Report Sync Complete)

## 1. Quick Startup
1. Double-click `start.bat` in the workspace root (`Remote-Classroom-App/run-all.js`).
2. Confirm terminal output displays:
   - `Server running on port 4000`
   - `DataBase Connected`
   - `VITE ready at http://localhost:5173`

## 2. Live Feature Walkthrough Order
1. **Teacher Flow**: `/teacherlogin` or `/teachersingup` -> `/create-class` -> Upload Resources & Assignments
2. **Student Flow** (Incognito Window): `/signup` or `/login` -> `/student-dashboard` -> Join Class
3. **Live Classroom**: `/live-class/:id` -> Interactive Whiteboard, Chat Panel, Live Poll, Waiting Room
4. **Rural Resilience & Offline Hub**:
   - `/notes-hub` — Offline notes library & 2G/3G Lite mode
   - `/system-health` — Live `/api/health` diagnostics, `RuralBandwidthBadge` download ETA, & offline queue inspector
   - Auto-appearing `OfflineStatusRibbon` during poor/offline connectivity
5. **AI & Analytics**: `/ai-chatbot` -> `/leaderboard` -> `/analytics`

## 3. Automated Verification Commands
```bash
# Client production build check
cd client && npx vite build

# Server rural utility & middleware verification suites
cd server
node tests/ruralNetworkUtils.test.js
node tests/healthAndMiddleware.test.js
node tests/sessionAndPayloadGuard.test.js
node tests/classroomMetricsAndEta.test.js
node tests/dataCleanup.test.js
```

## 4. Service Endpoints
- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:4000`
- **Health Probe**: `http://localhost:4000/api/health/ping`
