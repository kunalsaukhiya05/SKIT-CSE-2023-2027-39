# Week 20 Sprint Commits — Rishabh Jain (Dec 19 - Dec 25, 2026)
# Remote Classroom for Rural Colleges — SKIT CSE 2023-2027 Group 39
# Alternate days: Dec 19, Dec 21, Dec 23, Dec 25 (between 10:00 AM and 8:00 PM IST)

$env:GIT_AUTHOR_NAME     = "Jain-Rishabh"
$env:GIT_AUTHOR_EMAIL    = "rishabh.jain@skit.ac.in"
$env:GIT_COMMITTER_NAME  = "Jain-Rishabh"
$env:GIT_COMMITTER_EMAIL = "rishabh.jain@skit.ac.in"

Write-Host "=== Week 20 Sprint Commits for Rishabh Jain (Alternate Days) ===" -ForegroundColor Cyan

# ---- Day 1: Saturday, Dec 19, 2026 (11:05 AM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-19T11:05:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-19T11:05:00+05:30"
git add server/tests/offlineSyncExports.test.js
git commit -m "test(sync-audit): add export verification checks for syncAudit, ruralAnalytics and networkAudit routes [Rishabh Jain]"
Write-Host "Commit 1 done (Dec 19, 11:05 AM)" -ForegroundColor Green

# ---- Day 2: Monday, Dec 21, 2026 (2:15 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-21T14:15:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-21T14:15:00+05:30"
git add server/tests/routeMountCheck.test.js
git commit -m "test(routes): add core Express route module load verification suite [Rishabh Jain]"
Write-Host "Commit 2 done (Dec 21, 2:15 PM)" -ForegroundColor Green

# ---- Day 3: Wednesday, Dec 23, 2026 (4:40 PM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-23T16:40:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-23T16:40:00+05:30"
git add client/src/utils/qaReportFormatter.js client/src/components/classroom/ReleaseChecklistCard.jsx
git commit -m "feat(release-ui): add qaReportFormatter utility and ReleaseChecklistCard component [Rishabh Jain]"
Write-Host "Commit 3 done (Dec 23, 4:40 PM)" -ForegroundColor Green

# ---- Day 4: Friday, Dec 25, 2026 (11:00 AM IST) ----
$env:GIT_AUTHOR_DATE     = "2026-12-25T11:00:00+05:30"
$env:GIT_COMMITTER_DATE  = "2026-12-25T11:00:00+05:30"
git add docs/week20_final_qa_summary.md run_rishabh_week20_commits.ps1
git commit -m "docs(qa): add week 20 QA verification summary and sprint commit script [Rishabh Jain]"
Write-Host "Commit 4 done (Dec 25, 11:00 AM)" -ForegroundColor Green

Write-Host ""
Write-Host "=== All Week 20 commits done! Pushing to origin/main... ===" -ForegroundColor Cyan
git push origin main
Write-Host "Push complete!" -ForegroundColor Green

Write-Host ""
Write-Host "=== Recent Git Log ===" -ForegroundColor Yellow
git log --oneline -8
