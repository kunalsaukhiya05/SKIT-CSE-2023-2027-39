/**
 * schemaValidation.test.js
 * Standalone Mongoose schema validation, data integrity, and compound index audit suite.
 * Week 17 — Manish Regar | Remote Classroom for Rural Colleges
 */

const assert = require("assert");
const mongoose = require("mongoose");

const ClassModel = require("../models/class.model");
const AttendanceModel = require("../models/attendance.model");
const NoteModel = require("../models/note.model");
const AssignmentModel = require("../models/assignment.model");
const SubmissionModel = require("../models/submission.model");
const ChatModel = require("../models/chat.model");
const { getRegisteredSchemaIndexes } = require("../utils/dbIndexManager");

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}: ${err.message}`);
    failed++;
  }
}

console.log("\n=== Running Database Schema Validation & Index Integrity Suite ===\n");

runTest("ClassModel: validates valid classroom document", () => {
  const doc = new ClassModel({
    title: "Data Structures Lecture 1",
    subject: "Computer Science",
    date: new Date(),
    duration: 60,
    teacherName: "Prof. Sharma",
    status: "scheduled",
  });
  const err = doc.validateSync();
  assert.strictEqual(err, undefined);
});

runTest("ClassModel: rejects invalid status enum", () => {
  const doc = new ClassModel({
    title: "Invalid Status Class",
    subject: "Physics",
    date: new Date(),
    teacherName: "Prof. Verma",
    status: "archived_invalid",
  });
  const err = doc.validateSync();
  assert.ok(err && err.errors.status, "Expected status validation error");
});

runTest("AttendanceModel: validates present/late/absent status and rejects unknown", () => {
  const valid = new AttendanceModel({
    classId: new mongoose.Types.ObjectId(),
    studentId: new mongoose.Types.ObjectId(),
    studentName: "Manish Regar",
    status: "present",
  });
  assert.strictEqual(valid.validateSync(), undefined);

  const invalid = new AttendanceModel({
    classId: new mongoose.Types.ObjectId(),
    studentId: new mongoose.Types.ObjectId(),
    studentName: "Manish Regar",
    status: "excused_unknown",
  });
  const err = invalid.validateSync();
  assert.ok(err && err.errors.status, "Expected status validation error");
});

runTest("NoteModel: enforces valid category enum and required file metadata", () => {
  const valid = new NoteModel({
    title: "DBMS Normalization Notes",
    subject: "DBMS",
    category: "Lecture Notes",
    fileUrl: "https://res.cloudinary.com/demo/raw/upload/dbms.pdf",
    fileName: "dbms.pdf",
    teacherId: new mongoose.Types.ObjectId(),
    teacherName: "Prof. Gupta",
  });
  assert.strictEqual(valid.validateSync(), undefined);

  const missingFile = new NoteModel({
    title: "Incomplete Note",
    subject: "DBMS",
    teacherId: new mongoose.Types.ObjectId(),
    teacherName: "Prof. Gupta",
  });
  const err = missingFile.validateSync();
  assert.ok(err && err.errors.fileUrl && err.errors.fileName, "Expected missing fileUrl/fileName errors");
});

runTest("AssignmentModel & SubmissionModel: validate schema constraints", () => {
  const assignment = new AssignmentModel({
    title: "OS Scheduling Lab",
    description: "Implement Round Robin scheduling",
    subject: "Operating Systems",
    teacherId: new mongoose.Types.ObjectId(),
    teacherName: "Prof. Mehta",
    deadline: new Date(Date.now() + 86400000),
    status: "active",
  });
  assert.strictEqual(assignment.validateSync(), undefined);

  const submission = new SubmissionModel({
    assignmentId: assignment._id,
    studentId: new mongoose.Types.ObjectId(),
    studentName: "Manish Regar",
    status: "submitted",
  });
  assert.strictEqual(submission.validateSync(), undefined);
});

runTest("ChatModel: validates bilingual and complexityLevel enums", () => {
  const chat = new ChatModel({
    studentId: new mongoose.Types.ObjectId(),
    studentName: "Manish Regar",
    subject: "Mathematics",
    query: "Eigenvalues kya hota hai?",
    response: "Eigenvalues represent scalar scaling factors...",
    language: "bilingual",
    complexityLevel: "advanced",
    source: "gemini",
  });
  assert.strictEqual(chat.validateSync(), undefined);
});

runTest("Compound Indexes: verifies all 6 high-traffic models have compound indexes registered", () => {
  const audit = getRegisteredSchemaIndexes();
  assert.strictEqual(audit.length, 6);
  for (const entry of audit) {
    assert.ok(entry.indexes.length >= 2, `Expected >=2 indexes on ${entry.collection}`);
  }
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) {
  process.exit(1);
}
