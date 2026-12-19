/**
 * queryProjectionHelper.js
 * Lightweight Mongoose field projections and bounded pagination helpers
 * designed to reduce payload size on congested 2G/3G rural connections.
 * Manish Regar | Remote Classroom for Rural Colleges
 */

const PROJECTION_PRESETS = {
  STUDENT_SUMMARY_FIELDS: "fullName email course currentYear",
  CLASS_LIST_FIELDS: "title subject date duration roomId lowBandwidthMode allowAudioOnly isLive teacherName status",
  NOTE_CATALOG_FIELDS: "title subject topic category fileName fileSize fileType fileUrl downloadCount isLowBandwidthOptimized teacherName createdAt",
  ATTENDANCE_SLIM_FIELDS: "classId studentId studentName status date",
};

/**
 * Safely parses and clamps page/limit parameters for list endpoints.
 */
function parsePagination(pageInput = 1, limitInput = 20, maxLimit = 50) {
  const parsedPage = parseInt(pageInput, 10);
  const parsedLimit = parseInt(limitInput, 10);

  const page = Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;
  const rawLimit = Number.isFinite(parsedLimit) && parsedLimit >= 1 ? parsedLimit : 20;
  const limit = Math.min(rawLimit, maxLimit);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

module.exports = {
  PROJECTION_PRESETS,
  parsePagination,
};
