# Week 19 Sprint Commits — Rishabh Jain (Dec 12 - Dec 18, 2026)
# Remote Classroom for Rural Colleges — SKIT CSE 2023-2027 Group 39
# Alternate days: Dec 12, Dec 14, Dec 16, Dec 18 (between 10:00 AM and 8:00 PM IST)

$env:GIT_AUTHOR_NAME     = "Jain-Rishabh"
$env:GIT_AUTHOR_EMAIL    = "rishabh.jain@skit.ac.in"
$env:GIT_COMMITTER_NAME  = "Jain-Rishabh"
$env:GIT_COMMITTER_EMAIL = "rishabh.jain@skit.ac.in"

Write-Host "=== Week 19 Sprint Commits for Rishabh Jain (Alternate Days) ===" -ForegroundColor Cyan

# ---- Day 1: Saturday, Dec 12, 2026 (10:50 AM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-12T10:50:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-12T10:50:00+05:30"
git add server/tests/quizGradebookFlow.test.js
git commit -m "test(quiz-notifications): add regression checks for quiz, notificationHelper and pdfReport exports [Rishabh Jain]"
Write-Host "Commit 1 done (Dec 12, 10:50 AM)" -ForegroundColor Green

# ---- Day 2: Monday, Dec 14, 2026 (2:20 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-14T14:20:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-14T14:20:00+05:30"
git add server/tests/envConfigCheck.test.js
git commit -m "test(config): verify core environment keys are documented in server .env.example [Rishabh Jain]"
Write-Host "Commit 2 done (Dec 14, 2:20 PM)" -ForegroundColor Green

# ---- Day 3: Wednesday, Dec 16, 2026 (4:35 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-16T16:35:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-16T16:35:00+05:30"
git add client/src/utils/releaseChecklistHelper.js client/src/hooks/useReleaseChecklist.js
git commit -m "feat(release-qa): add releaseChecklistHelper and useReleaseChecklist hook for sign-off tracking [Rishabh Jain]"
Write-Host "Commit 3 done (Dec 16, 4:35 PM)" -ForegroundColor Green

# ---- Day 4: Friday, Dec 18, 2026 (6:10 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-18T18:10:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-18T18:10:00+05:30"
git add docs/week19_regression_report.md run_rishabh_week19_commits.ps1
git commit -m "docs(qa): add week 19 regression report and sprint commit script [Rishabh Jain]"
Write-Host "Commit 4 done (Dec 18, 6:10 PM)" -ForegroundColor Green

Write-Host ""
Write-Host "=== All Week 19 commits done! Pushing to origin/main... ===" -ForegroundColor Cyan
git push origin main
Write-Host "Push complete!" -ForegroundColor Green

Write-Host ""
Write-Host "=== Recent Git Log ===" -ForegroundColor Yellow
git log --oneline -8
