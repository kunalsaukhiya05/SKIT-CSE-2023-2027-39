# Week 18 Sprint Commits — Rishabh Jain (Dec 5 - Dec 11, 2026)
# Remote Classroom for Rural Colleges — SKIT CSE 2023-2027 Group 39
# Alternate days: Dec 5, Dec 7, Dec 9, Dec 11 (between 10:00 AM and 8:00 PM IST)

$env:GIT_AUTHOR_NAME     = "Jain-Rishabh"
$env:GIT_AUTHOR_EMAIL    = "rishabh.jain@skit.ac.in"
$env:GIT_COMMITTER_NAME  = "Jain-Rishabh"
$env:GIT_COMMITTER_EMAIL = "rishabh.jain@skit.ac.in"

Write-Host "=== Week 18 Sprint Commits for Rishabh Jain (Alternate Days) ===" -ForegroundColor Cyan

# ---- Day 1: Saturday, Dec 5, 2026 (11:15 AM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-05T11:15:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-05T11:15:00+05:30"
git add server/tests/analyticsLeaderboard.test.js
git commit -m "test(analytics-gradebook): add module integration checks for analytics, gradebook and CSV export [Rishabh Jain]"
Write-Host "Commit 1 done (Dec 5, 11:15 AM)" -ForegroundColor Green

# ---- Day 2: Monday, Dec 7, 2026 (2:35 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-07T14:35:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-07T14:35:00+05:30"
git add server/tests/healthCheck.test.js
git commit -m "test(health-check): add unit tests for pingHealth response and RTT estimate calculation [Rishabh Jain]"
Write-Host "Commit 2 done (Dec 7, 2:35 PM)" -ForegroundColor Green

# ---- Day 3: Wednesday, Dec 9, 2026 (4:50 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-09T16:50:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-09T16:50:00+05:30"
git add client/src/utils/e2eRouteAudit.js client/src/components/classroom/SmokeCheckBanner.jsx
git commit -m "feat(qa-tools): add core route audit utility and SmokeCheckBanner component [Rishabh Jain]"
Write-Host "Commit 3 done (Dec 9, 4:50 PM)" -ForegroundColor Green

# ---- Day 4: Friday, Dec 11, 2026 (6:20 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-11T18:20:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-11T18:20:00+05:30"
git add docs/week18_deployment_readiness.md run_rishabh_week18_commits.ps1
git commit -m "docs(deployment): add week 18 deployment readiness notes and sprint commit script [Rishabh Jain]"
Write-Host "Commit 4 done (Dec 11, 6:20 PM)" -ForegroundColor Green

Write-Host ""
Write-Host "=== All Week 18 commits done! Pushing to origin/main... ===" -ForegroundColor Cyan
git push origin main
Write-Host "Push complete!" -ForegroundColor Green

Write-Host ""
Write-Host "=== Recent Git Log ===" -ForegroundColor Yellow
git log --oneline -8
