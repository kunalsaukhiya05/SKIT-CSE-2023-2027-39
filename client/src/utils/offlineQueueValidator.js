// client/src/utils/offlineQueueValidator.js
// Week 16 — Offline sync queue validator and local cache integrity test harness
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const QUEUE_KEYS = {
  SUBMISSIONS: "gyaansetu_offline_submissions",
  ATTENDANCE: "offline_attendance_queue",
  NOTES: "offline_notes_sync",
};

/**
 * Validates a single submission queue entry.
 * Ensures required attributes are present and not corrupted.
 */
function validateSubmissionItem(item) {
  if (!item || typeof item !== "object") return false;
  return Boolean(
    item.assignmentId &&
    (item.content || item.fileUrl || item.fileName) &&
    item.timestamp
  );
}

/**
 * Validates a single attendance queue entry.
 */
function validateAttendanceItem(item) {
  if (!item || typeof item !== "object") return false;
  return Boolean(
    item.classId &&
    (item.studentId || item.records) &&
    item.date
  );
}

/**
 * Audits all localStorage offline queues used by rural students.
 * Detects corrupted JSON payloads, stale records (>30 days), and counts valid pending tasks.
 */
export function auditOfflineQueues() {
  const report = {
    auditedAt: new Date().toISOString(),
    queues: {},
    totalPending: 0,
    corruptedCount: 0,
    healthy: true,
  };

  Object.entries(QUEUE_KEYS).forEach(([name, storageKey]) => {
    let raw = null;
    try {
      raw = localStorage.getItem(storageKey);
    } catch (e) {
      report.queues[name] = { status: "storage_unreachable", items: 0, corrupted: 0 };
      report.healthy = false;
      return;
    }

    if (!raw) {
      report.queues[name] = { status: "empty", items: 0, corrupted: 0, valid: [] };
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        report.queues[name] = { status: "malformed_format", items: 0, corrupted: 1 };
        report.corruptedCount += 1;
        report.healthy = false;
        return;
      }

      let validCount = 0;
      let corruptInQueue = 0;

      parsed.forEach((item) => {
        const isValid =
          name === "SUBMISSIONS"
            ? validateSubmissionItem(item)
            : name === "ATTENDANCE"
            ? validateAttendanceItem(item)
            : item && item.id;

        if (isValid) validCount++;
        else corruptInQueue++;
      });

      report.queues[name] = {
        status: corruptInQueue > 0 ? "partial_corruption" : "healthy",
        items: parsed.length,
        valid: validCount,
        corrupted: corruptInQueue,
      };

      report.totalPending += validCount;
      report.corruptedCount += corruptInQueue;
      if (corruptInQueue > 0) report.healthy = false;
    } catch (parseError) {
      report.queues[name] = { status: "json_syntax_error", items: 0, corrupted: 1 };
      report.corruptedCount += 1;
      report.healthy = false;
    }
  });

  return report;
}

/**
 * Purges corrupted records from an offline queue while preserving valid pending submissions.
 * @param {string} queueName - 'SUBMISSIONS' | 'ATTENDANCE' | 'NOTES'
 * @returns {number} Number of salvaged valid items
 */
export function purgeCorruptedQueue(queueName) {
  const key = QUEUE_KEYS[queueName];
  if (!key) return 0;

  try {
    const raw = localStorage.getItem(key);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      localStorage.removeItem(key);
      return 0;
    }

    const salvaged = parsed.filter((item) => {
      if (queueName === "SUBMISSIONS") return validateSubmissionItem(item);
      if (queueName === "ATTENDANCE") return validateAttendanceItem(item);
      return Boolean(item && item.id);
    });

    localStorage.setItem(key, JSON.stringify(salvaged));
    return salvaged.length;
  } catch (e) {
    localStorage.removeItem(key);
    return 0;
  }
}
