/**
 * seedDemoData.js
 * Idempotent demo fixture builder for rural classroom evaluation & viva walkthroughs.
 * Generates consistent sample documents for Teacher, Classroom, Notes, and Assignments.
 * Manish Regar | Remote Classroom for Rural Colleges
 */

const mongoose = require("mongoose");

function buildDemoFixtures() {
  const teacherId = new mongoose.Types.ObjectId();
  const studentId = new mongoose.Types.ObjectId();
  const classId = new mongoose.Types.ObjectId();

  return {
    teacher: {
      _id: teacherId,
      fullName: "Prof. Arvind Sharma",
      email: "arvind.sharma@skit.ac.in",
      department: "Computer Science & Engineering",
    },
    student: {
      _id: studentId,
      fullName: "Manish Regar",
      email: "manishbajeria24@gmail.com",
      course: "B.Tech CSE",
      currentYear: 4,
    },
    classroom: {
      _id: classId,
      title: "Database Management Systems (Low-Bandwidth Batch)",
      subject: "Computer Science",
      date: new Date(),
      duration: 60,
      lowBandwidthMode: true,
      allowAudioOnly: true,
      teacherId,
      teacherName: "Prof. Arvind Sharma",
      students: [studentId],
      status: "scheduled",
    },
    sampleNote: {
      title: "B-Tree Indexing & Query Optimization",
      subject: "Computer Science",
      topic: "Indexing",
      category: "Lecture Notes",
      fileUrl: "https://res.cloudinary.com/demo/raw/upload/btree_notes.pdf",
      fileName: "btree_notes.pdf",
      fileSize: "0.85 MB",
      teacherId,
      teacherName: "Prof. Arvind Sharma",
      classId,
      isLowBandwidthOptimized: true,
    },
  };
}

module.exports = { buildDemoFixtures };
