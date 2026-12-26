/**
 * classroomMetricsAggregator.js
 * Pure summary helper computing attendance ratios, quiz participation rates,
 * and low-bandwidth student proportions for classroom analytics dashboards.
 *
 * Author: Kunal Saukhiya | Sprint 6
 */

/**
 * Compute normalized percentage safely avoiding divide-by-zero errors.
 */
function computeSafePercentage(numerator, denominator) {
  const num = Math.max(0, Number(numerator) || 0);
  const den = Math.max(0, Number(denominator) || 0);
  if (den === 0) return 0;
  return Number(((num / den) * 100).toFixed(1));
}

/**
 * Summarize classroom session records across attendance and network quality tiers.
 */
function summarizeClassroomSession({ attendanceRecords = [], telemetrySamples = [] } = {}) {
  const totalStudents = attendanceRecords.length;
  const presentCount = attendanceRecords.filter(
    (r) => String(r?.status || "").toLowerCase() === "present"
  ).length;

  const totalTelemetry = telemetrySamples.length;
  const lowBandwidthSamples = telemetrySamples.filter((sample) => {
    const tier = String(sample?.effectiveType || "").toLowerCase();
    return tier === "2g" || tier === "slow-2g" || Number(sample?.rttMs) >= 450;
  }).length;

  return {
    totalStudents,
    presentCount,
    attendanceRate: computeSafePercentage(presentCount, totalStudents),
    totalTelemetry,
    lowBandwidthCount: lowBandwidthSamples,
    lowBandwidthRatio: computeSafePercentage(lowBandwidthSamples, totalTelemetry),
  };
}

module.exports = {
  computeSafePercentage,
  summarizeClassroomSession,
};
