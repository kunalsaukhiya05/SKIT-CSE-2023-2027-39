/**
 * dataSanitizerCleanup.js
 * Resolves common data-related issues across MongoDB collections:
 * - Deduplicates classroom student enrollment arrays
 * - Normalizes subject names and trims whitespace fields
 * - Detects and reports orphaned attendance/submission references
 * Week 18 — Manish Regar | Remote Classroom for Rural Colleges
 */

const mongoose = require("mongoose");

/**
 * Deduplicates an array of ObjectIds or string IDs while preserving order.
 */
function deduplicateObjectIds(ids = []) {
  const seen = new Set();
  const unique = [];
  for (const id of ids) {
    if (!id) continue;
    const key = id.toString();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(id);
    }
  }
  return unique;
}

/**
 * Normalizes academic subject strings (trims & collapses extra spaces).
 */
function normalizeSubjectLabel(subject = "") {
  if (typeof subject !== "string") return "General";
  const cleaned = subject.trim().replace(/\s+/g, " ");
  return cleaned || "General";
}

/**
 * Filters out records referencing invalid or missing parent ObjectIds.
 */
function findOrphanedReferences(records = [], validParentIds = new Set(), refField = "classId") {
  const orphaned = [];
  for (const rec of records) {
    const refVal = rec && rec[refField];
    if (!refVal || !mongoose.Types.ObjectId.isValid(refVal.toString())) {
      orphaned.push(rec);
      continue;
    }
    if (!validParentIds.has(refVal.toString())) {
      orphaned.push(rec);
    }
  }
  return orphaned;
}

module.exports = {
  deduplicateObjectIds,
  normalizeSubjectLabel,
  findOrphanedReferences,
};
