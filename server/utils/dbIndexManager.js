/**
 * dbIndexManager.js
 * Utility to synchronize and audit compound database indexes across high-traffic collections
 * for low-latency rural classroom queries.
 * Week 16 — Manish Regar | Remote Classroom for Rural Colleges
 */

const ClassModel = require("../models/class.model");
const AttendanceModel = require("../models/attendance.model");
const NoteModel = require("../models/note.model");
const AssignmentModel = require("../models/assignment.model");
const SubmissionModel = require("../models/submission.model");
const ChatModel = require("../models/chat.model");

const MANAGED_MODELS = [
  { name: "Class", model: ClassModel },
  { name: "Attendance", model: AttendanceModel },
  { name: "Note", model: NoteModel },
  { name: "Assignment", model: AssignmentModel },
  { name: "Submission", model: SubmissionModel },
  { name: "Chat", model: ChatModel },
];

/**
 * Synchronizes schema-defined compound indexes with MongoDB collections.
 * Safe to invoke during deployment startup or maintenance windows.
 */
async function syncAllCollectionIndexes() {
  const results = [];
  for (const { name, model } of MANAGED_MODELS) {
    try {
      const synced = await model.syncIndexes();
      results.push({
        collection: name,
        status: "synced",
        droppedIndexes: synced,
      });
    } catch (err) {
      results.push({
        collection: name,
        status: "error",
        error: err.message,
      });
    }
  }
  return results;
}

/**
 * Audits schema-level index definitions without requiring an active DB connection.
 */
function getRegisteredSchemaIndexes() {
  return MANAGED_MODELS.map(({ name, model }) => ({
    collection: name,
    indexes: model.schema.indexes().map(([fields, options]) => ({
      fields,
      options: options || {},
    })),
  }));
}

module.exports = {
  MANAGED_MODELS,
  syncAllCollectionIndexes,
  getRegisteredSchemaIndexes,
};
