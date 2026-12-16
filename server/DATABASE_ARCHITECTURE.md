# GyaanSetu — Database Architecture & Deployment Reference

**Maintainer:** Manish Regar (`Database Schema Design, Backend APIs & AI Services`)  
**Project:** Remote Classroom for Rural Colleges (`SKIT-CSE-2023-2027-39`)

---

## 1. Core Mongoose Collections & Indexes (33 Verified Indexes)

| Collection | Model File | Key Compound / Unique / Text Indexes |
|---|---|---|
| `Class` | `server/models/class.model.js` | `{ teacherId: 1, status: 1 }`, `{ status: 1, date: -1 }`, `{ students: 1, status: 1, date: -1 }`, `{ subject: 1, status: 1, date: -1 }` |
| `Attendance` | `server/models/attendance.model.js` | Unique `{ classId: 1, studentId: 1, date: 1 }`, `{ studentId: 1, status: 1, date: -1 }`, `{ classId: 1, status: 1, date: -1 }` |
| `Note` | `server/models/note.model.js` | `{ subject: 1, topic: 1 }`, `{ classId: 1, createdAt: -1 }`, `{ subject: 1, category: 1, createdAt: -1 }`, Text index on `title, subject, topic` |
| `Assignment` | `server/models/assignment.model.js` | `{ classId: 1, status: 1, deadline: 1 }`, `{ teacherId: 1, status: 1, createdAt: -1 }` |
| `Submission` | `server/models/submission.model.js` | Unique `{ assignmentId: 1, studentId: 1 }`, `{ studentId: 1, status: 1, submittedAt: -1 }`, `{ assignmentId: 1, status: 1 }` |
| `Chat` | `server/models/chat.model.js` | `{ studentId: 1, createdAt: -1 }`, `{ subject: 1, createdAt: -1 }` |

---

## 2. Aggregation Pipelines & AI Services

- **Student Attendance Analytics:** `GET /api/analytics/student/:studentId/attendance` — computes effective attendance percentage, monthly trend, and `< 75%` warning badge using parallel `$group` pipelines with `.allowDiskUse(true)`.
- **Assignment Completion Analytics:** `GET /api/analytics/student/:studentId/assignments` — joins `Submission` and `Assignment` via `$lookup` to calculate completion percentage and on-time submission ratio.
- **Classroom Performance Summary:** `GET /api/analytics/classroom/:classroomId/performance-summary` — multi-stage aggregation returning overall attendance, submission rate, and top 10 at-risk students.
- **AI Doubt Solver & Usage Stats:** `POST /api/chatbot/ask` and `GET /api/chatbot/stats` — Google Gemini 1.5 Flash integration with bilingual (English/Hindi/Hinglish) prompt templates, offline rule-based fallback, and usage telemetry aggregation.

---

## 3. Production MongoDB Atlas & Verification

- **Connection Layer:** `server/DB/DB.connection.js` (`maxPoolSize: 20`, `minPoolSize: 2`, `retryWrites: true`, `w: "majority"`, graceful `SIGINT`/`SIGTERM` shutdown).
- **Pre-Deployment Verification:**
  ```bash
  cd server && npm run db:verify
  ```
  Executes schema validation, referential integrity, 250-user concurrent stress benchmarks, data cleanup tests, and backup manifest tests.
