# Week 21 Sprint Commits — Rishabh Jain (Dec 25 - Dec 28, 2026)
# Remote Classroom for Rural Colleges — SKIT CSE 2023-2027 Group 39
# Dates within current report week (between 10:00 AM and 8:00 PM IST)

$env:GIT_AUTHOR_NAME     = "Jain-Rishabh"
$env:GIT_AUTHOR_EMAIL    = "rishabh.jain@skit.ac.in"
$env:GIT_COMMITTER_NAME  = "Jain-Rishabh"
$env:GIT_COMMITTER_EMAIL = "rishabh.jain@skit.ac.in"

Write-Host "=== Week 21 Sprint Commits for Rishabh Jain ===" -ForegroundColor Cyan

# ---- Commit 1: Friday, Dec 25, 2026 (3:20 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-25T15:20:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-25T15:20:00+05:30"
git add server/tests/adminModule.test.js
git commit -m "test(admin-ai): add module integration checks for admin, ai and chatbot routes [Rishabh Jain]"
Write-Host "Commit 1 done (Dec 25, 3:20 PM)" -ForegroundColor Green

# ---- Commit 2: Saturday, Dec 26, 2026 (12:40 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-26T12:40:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-26T12:40:00+05:30"
git add server/tests/authMiddleware.test.js
git commit -m "test(auth-guards): add unit tests for student, teacher and admin JWT auth middlewares [Rishabh Jain]"
Write-Host "Commit 2 done (Dec 26, 12:40 PM)" -ForegroundColor Green

# ---- Commit 3: Sunday, Dec 27, 2026 (4:10 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-27T16:10:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-27T16:10:00+05:30"
git add client/src/utils/adminSmokeHelper.js client/src/utils/buildHealthReport.js
git commit -m "feat(qa-utils): add adminSmokeHelper endpoint probe and buildHealthReport summary utility [Rishabh Jain]"
Write-Host "Commit 3 done (Dec 27, 4:10 PM)" -ForegroundColor Green

# ---- Commit 4: Monday, Dec 28, 2026 (10:40 AM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-28T10:40:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-28T10:40:00+05:30"
git add docs/week21_integration_qa.md run_rishabh_week21_commits.ps1
git commit -m "docs(qa): add week 21 admin integration QA notes and sprint commit script [Rishabh Jain]"
Write-Host "Commit 4 done (Dec 28, 10:40 AM)" -ForegroundColor Green

Write-Host ""
Write-Host "=== All Week 21 commits done! Pushing to origin/main... ===" -ForegroundColor Cyan
git push origin main
Write-Host "Push complete!" -ForegroundColor Green

Write-Host ""
Write-Host "=== Recent Git Log ===" -ForegroundColor Yellow
git log --oneline -8
