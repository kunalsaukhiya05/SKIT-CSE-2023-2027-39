/**
 * bandwidthTelemetryReporter.js
 * Batched client telemetry reporter optimized for rural intermittent 2G/3G networks.
 * Buffers network samples locally when offline and flushes to /api/telemetry in small batches.
 *
 * Author: Kunal Saukhiya | Sprint 5
 */

import api from "./api";

const BUFFER_STORAGE_KEY = "gyaansetu_telemetry_buffer_v1";
const MAX_BUFFER_ITEMS = 50;
const BATCH_SIZE = 10;

function readBuffer() {
  try {
    const raw = localStorage.getItem(BUFFER_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBuffer(items) {
  try {
    localStorage.setItem(
      BUFFER_STORAGE_KEY,
      JSON.stringify(items.slice(-MAX_BUFFER_ITEMS))
    );
  } catch {
    // Ignore storage quota errors cleanly so UI stays responsive
  }
}

/**
 * Record a single telemetry sample into the local ring buffer.
 */
export function recordTelemetrySample({
  classroomId = "global",
  rttMs = null,
  downlinkMbps = null,
  effectiveType = "unknown",
  packetLoss = 0,
}) {
  const sample = {
    classroomId,
    rttMs: typeof rttMs === "number" ? Math.round(rttMs) : null,
    downlinkMbps: typeof downlinkMbps === "number" ? Number(downlinkMbps.toFixed(2)) : null,
    effectiveType,
    packetLoss: Number(packetLoss) || 0,
    capturedAt: new Date().toISOString(),
  };

  const buffer = readBuffer();
  buffer.push(sample);
  writeBuffer(buffer);
  return sample;
}

/**
 * Flush buffered telemetry samples in compact batches when connectivity is available.
 */
export async function flushTelemetryBuffer() {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return { flushed: 0, remaining: readBuffer().length, offline: true };
  }

  const buffer = readBuffer();
  if (buffer.length === 0) {
    return { flushed: 0, remaining: 0, offline: false };
  }

  const batch = buffer.slice(0, BATCH_SIZE);
  const remainder = buffer.slice(BATCH_SIZE);

  try {
    await api.post("api/telemetry/log", { samples: batch });
    writeBuffer(remainder);
    return { flushed: batch.length, remaining: remainder.length, offline: false };
  } catch {
    return { flushed: 0, remaining: buffer.length, offline: false, failed: true };
  }
}

export function getBufferedTelemetryCount() {
  return readBuffer().length;
}
