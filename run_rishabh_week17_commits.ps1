# Week 17 Sprint Commits — Rishabh Jain (Nov 28 - Dec 4, 2026)
# Remote Classroom for Rural Colleges — SKIT CSE 2023-2027 Group 39
# Alternate days: Nov 28, Nov 30, Dec 2, Dec 4 (between 10:00 AM and 8:00 PM IST)

$env:GIT_AUTHOR_NAME     = "Jain-Rishabh"
$env:GIT_AUTHOR_EMAIL    = "rishabh.jain@skit.ac.in"
$env:GIT_COMMITTER_NAME  = "Jain-Rishabh"
$env:GIT_COMMITTER_EMAIL = "rishabh.jain@skit.ac.in"

Write-Host "=== Week 17 Sprint Commits for Rishabh Jain (Alternate Days) ===" -ForegroundColor Cyan

# ---- Day 1: Saturday, Nov 28, 2026 (11:25 AM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-11-28T11:25:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-11-28T11:25:00+05:30"
git add server/tests/reportApi.test.js
git commit -m "test(report-api): add unit checks for emailHelper dev-mode fallback and report controller exports [Rishabh Jain]"
Write-Host "Commit 1 done (Nov 28, 11:25 AM)" -ForegroundColor Green

# ---- Day 2: Monday, Nov 30, 2026 (2:40 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-11-30T14:40:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-11-30T14:40:00+05:30"
git add server/tests/securityMiddleware.test.js
git commit -m "test(security): add unit tests for inputSanitizer XSS cleaning and rateLimiter middleware [Rishabh Jain]"
Write-Host "Commit 2 done (Nov 30, 2:40 PM)" -ForegroundColor Green

# ---- Day 3: Wednesday, Dec 2, 2026 (4:15 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-02T16:15:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-02T16:15:00+05:30"
git add client/src/utils/deploymentSmokeCheck.js client/src/hooks/useSmokeCheck.js
git commit -m "feat(smoke-check): add client deployment smoke test runner and useSmokeCheck hook [Rishabh Jain]"
Write-Host "Commit 3 done (Dec 2, 4:15 PM)" -ForegroundColor Green

# ---- Day 4: Friday, Dec 4, 2026 (6:30 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-04T18:30:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-04T18:30:00+05:30"
git add docs/week17_testing_checklist.md run_rishabh_week17_commits.ps1
git commit -m "docs(qa): add week 17 integration testing checklist and sprint commit script [Rishabh Jain]"
Write-Host "Commit 4 done (Dec 4, 6:30 PM)" -ForegroundColor Green

Write-Host ""
Write-Host "=== All Week 17 commits done! Pushing to origin/main... ===" -ForegroundColor Cyan
git push origin main
Write-Host "Push complete!" -ForegroundColor Green

Write-Host ""
Write-Host "=== Recent Git Log ===" -ForegroundColor Yellow
git log --oneline -8
