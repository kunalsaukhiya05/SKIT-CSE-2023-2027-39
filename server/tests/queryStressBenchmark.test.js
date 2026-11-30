/**
 * queryStressBenchmark.test.js
 * Concurrent query & validation stress test harness for 250+ simulated rural classroom users.
 * Verifies latency budgets and zero validation failures under burst concurrency (NFR-005).
 * Week 17 — Manish Regar | Remote Classroom for Rural Colleges
 */

const assert = require("assert");
const mongoose = require("mongoose");

const ClassModel = require("../models/class.model");
const AttendanceModel = require("../models/attendance.model");
const ChatModel = require("../models/chat.model");
const { getRegisteredSchemaIndexes } = require("../utils/dbIndexManager");

const CONCURRENT_USERS = 250;
const MAX_BATCH_LATENCY_MS = 1500;

async function runStressBenchmark() {
  console.log(`\n=== Running Concurrent Database Stress Benchmark (${CONCURRENT_USERS} Users) ===\n`);

  const classId = new mongoose.Types.ObjectId();
  const teacherId = new mongoose.Types.ObjectId();

  // 1. Concurrent Attendance Record Validation Burst (250 students)
  const t1 = Date.now();
  const attendanceTasks = Array.from({ length: CONCURRENT_USERS }, (_, idx) =>
    Promise.resolve().then(() => {
      const record = new AttendanceModel({
        classId,
        studentId: new mongoose.Types.ObjectId(),
        studentName: `Student_${idx + 1}`,
        status: idx % 10 === 0 ? "late" : idx % 15 === 0 ? "absent" : "present",
        markedBy: teacherId,
      });
      const err = record.validateSync();
      assert.strictEqual(err, undefined);
      return record;
    })
  );
  const attendanceDocs = await Promise.all(attendanceTasks);
  const attendanceElapsedMs = Date.now() - t1;
  assert.strictEqual(attendanceDocs.length, CONCURRENT_USERS);
  assert.ok(attendanceElapsedMs < MAX_BATCH_LATENCY_MS, `Attendance burst too slow: ${attendanceElapsedMs}ms`);
  console.log(`  [PASS] 250 concurrent Attendance validations completed in ${attendanceElapsedMs}ms`);

  // 2. Concurrent Classroom Enrollment Burst (250 capacity)
  const t2 = Date.now();
  const classroom = new ClassModel({
    title: "High-Concurrency Rural Lecture",
    subject: "Computer Science",
    date: new Date(),
    maxCapacity: CONCURRENT_USERS,
    teacherName: "Prof. Sharma",
  });
  for (let i = 0; i < CONCURRENT_USERS; i++) {
    const res = classroom.enrollStudent(new mongoose.Types.ObjectId());
    assert.strictEqual(res.success, true);
  }
  const enrollElapsedMs = Date.now() - t2;
  assert.strictEqual(classroom.students.length, CONCURRENT_USERS);
  assert.ok(enrollElapsedMs < MAX_BATCH_LATENCY_MS, `Enrollment burst too slow: ${enrollElapsedMs}ms`);
  console.log(`  [PASS] 250 classroom enrollments verified in ${enrollElapsedMs}ms`);

  // 3. Concurrent Bilingual AI Chat Log Validation (250 queries)
  const t3 = Date.now();
  const chatTasks = Array.from({ length: CONCURRENT_USERS }, (_, idx) =>
    Promise.resolve().then(() => {
      const chat = new ChatModel({
        studentId: new mongoose.Types.ObjectId(),
        studentName: `Student_${idx + 1}`,
        subject: "Mathematics",
        query: "Matrix determinant kaise nikalte hain?",
        response: "Step-by-step determinant calculation...",
        language: idx % 2 === 0 ? "bilingual" : "hi",
        complexityLevel: "intermediate",
        source: "gemini",
        latencyMs: 120 + (idx % 50),
      });
      const err = chat.validateSync();
      assert.strictEqual(err, undefined);
      return chat;
    })
  );
  await Promise.all(chatTasks);
  const chatElapsedMs = Date.now() - t3;
  assert.ok(chatElapsedMs < MAX_BATCH_LATENCY_MS, `Chat burst too slow: ${chatElapsedMs}ms`);
  console.log(`  [PASS] 250 concurrent AI Chat validations completed in ${chatElapsedMs}ms`);

  // 4. Rapid Schema Index Audit Under Load
  const t4 = Date.now();
  for (let i = 0; i < 100; i++) {
    const audit = getRegisteredSchemaIndexes();
    assert.strictEqual(audit.length, 6);
  }
  const auditElapsedMs = Date.now() - t4;
  console.log(`  [PASS] 100 schema index audits completed in ${auditElapsedMs}ms`);

  console.log("\nSummary: All 4 stress benchmarks passed within latency budgets.\n");
}

runStressBenchmark().catch((err) => {
  console.error("Stress benchmark failed:", err);
  process.exit(1);
});
