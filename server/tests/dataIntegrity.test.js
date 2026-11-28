/**
 * dataIntegrity.test.js
 * Referential integrity, unique index constraints, and schema instance method tests.
 * Week 17 — Manish Regar | Remote Classroom for Rural Colleges
 */

const assert = require("assert");
const mongoose = require("mongoose");

const ClassModel = require("../models/class.model");
const AttendanceModel = require("../models/attendance.model");
const SubmissionModel = require("../models/submission.model");
const NoteModel = require("../models/note.model");
const ChatModel = require("../models/chat.model");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}: ${err.message}`);
    failed++;
  }
}

console.log("\n=== Running Data Integrity & Referential Consistency Suite ===\n");

test("ClassModel: enrollStudent prevents duplicate enrollment and enforces capacity", () => {
  const s1 = new mongoose.Types.ObjectId();
  const s2 = new mongoose.Types.ObjectId();
  const s3 = new mongoose.Types.ObjectId();

  const classroom = new ClassModel({
    title: "Networks Lab",
    subject: "Computer Networks",
    date: new Date(),
    maxCapacity: 2,
    teacherName: "Prof. Rao",
  });

  const r1 = classroom.enrollStudent(s1);
  assert.strictEqual(r1.success, true);
  assert.strictEqual(classroom.isStudentEnrolled(s1), true);

  const dup = classroom.enrollStudent(s1);
  assert.strictEqual(dup.success, false);

  classroom.enrollStudent(s2);
  const full = classroom.enrollStudent(s3);
  assert.strictEqual(full.success, false);
  assert.strictEqual(classroom.students.length, 2);
});

test("AttendanceModel: enforces unique compound key (classId, studentId, date)", () => {
  const indexes = AttendanceModel.schema.indexes();
  const hasUniqueCompound = indexes.some(
    ([fields, opts]) =>
      fields.classId === 1 &&
      fields.studentId === 1 &&
      fields.date === 1 &&
      opts &&
      opts.unique === true
  );
  assert.strictEqual(hasUniqueCompound, true, "Missing unique attendance compound index");
});

test("SubmissionModel: enforces unique compound key (assignmentId, studentId)", () => {
  const indexes = SubmissionModel.schema.indexes();
  const hasUniqueCompound = indexes.some(
    ([fields, opts]) =>
      fields.assignmentId === 1 &&
      fields.studentId === 1 &&
      opts &&
      opts.unique === true
  );
  assert.strictEqual(hasUniqueCompound, true, "Missing unique submission compound index");
});

test("NoteModel: validates ObjectId references for teacherId and classId", () => {
  const teacherId = new mongoose.Types.ObjectId();
  const classId = new mongoose.Types.ObjectId();
  const note = new NoteModel({
    title: "Unit 3 Slides",
    subject: "Algorithms",
    fileUrl: "https://res.cloudinary.com/demo/unit3.pdf",
    fileName: "unit3.pdf",
    teacherId,
    teacherName: "Prof. Iyer",
    classId,
  });
  assert.strictEqual(note.validateSync(), undefined);
  assert.ok(mongoose.Types.ObjectId.isValid(note.teacherId));
  assert.ok(mongoose.Types.ObjectId.isValid(note.classId));
});

test("ChatModel: rejects invalid source or feedback enum values", () => {
  const invalidChat = new ChatModel({
    studentId: new mongoose.Types.ObjectId(),
    studentName: "Manish Regar",
    query: "What is B-Tree?",
    response: "Self-balancing tree...",
    source: "unknown_source",
    feedback: "invalid_feedback",
  });
  const err = invalidChat.validateSync();
  assert.ok(err && err.errors.source && err.errors.feedback);
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) process.exit(1);
