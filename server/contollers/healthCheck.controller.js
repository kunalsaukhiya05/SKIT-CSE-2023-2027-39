// server/contollers/healthCheck.controller.js
// Week 16 — System health, telemetry diagnostics, and rural latency probe
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const mongoose = require("mongoose");
const os = require("os");

/**
 * GET /api/health/ping
 * Lightweight ping endpoint designed for low-overhead rural latency estimation.
 * Returns minimal JSON payload (<100 bytes) to save mobile data.
 */
function pingHealth(req, res) {
  const clientSendTime = req.query.t ? parseInt(req.query.t, 10) : null;
  const serverTime = Date.now();
  const latency = clientSendTime ? serverTime - clientSendTime : null;

  res.status(200).json({
    status: "ok",
    st: serverTime,
    ...(latency !== null && { rttEstimateMs: latency }),
  });
}

/**
 * GET /api/health
 * Comprehensive system diagnostics for remote classroom nodes:
 * - MongoDB connection health and ping time
 * - Node process memory footprint and CPU load
 * - System uptime and environment telemetry
 */
async function getSystemHealth(req, res) {
  const startTime = Date.now();

  // 1. Database Connectivity Assessment
  let dbStatus = "disconnected";
  let dbPingMs = null;
  const dbState = mongoose.connection.readyState;
  const dbStateMap = { 0: "disconnected", 1: "connected", 2: "connecting", 3: "disconnecting" };
  dbStatus = dbStateMap[dbState] || "unknown";

  if (dbState === 1 && mongoose.connection.db) {
    try {
      const pingStart = Date.now();
      await mongoose.connection.db.admin().ping();
      dbPingMs = Date.now() - pingStart;
    } catch (err) {
      dbStatus = "degraded";
    }
  }

  // 2. Memory Footprint
  const mem = process.memoryUsage();
  const memoryTelemetry = {
    rssMb: +(mem.rss / (1024 * 1024)).toFixed(2),
    heapTotalMb: +(mem.heapTotal / (1024 * 1024)).toFixed(2),
    heapUsedMb: +(mem.heapUsed / (1024 * 1024)).toFixed(2),
    externalMb: +(mem.external / (1024 * 1024)).toFixed(2),
  };

  // 3. System Load & Platform Metrics
  const systemMetrics = {
    platform: process.platform,
    nodeVersion: process.version,
    uptimeSec: Math.floor(process.uptime()),
    systemUptimeSec: Math.floor(os.uptime()),
    loadAvg: os.loadavg(),
    freeMemMb: +(os.freemem() / (1024 * 1024)).toFixed(2),
    totalMemMb: +(os.totalmem() / (1024 * 1024)).toFixed(2),
  };

  const responseTimeMs = Date.now() - startTime;
  const isHealthy = dbStatus === "connected" && memoryTelemetry.heapUsedMb < 1500;

  res.status(isHealthy ? 200 : 503).json({
    status: isHealthy ? "healthy" : "warning",
    service: "GyaanSetu Rural Classroom API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    responseTimeMs,
    database: {
      status: dbStatus,
      pingMs: dbPingMs,
      host: mongoose.connection.host || "localhost",
      name: mongoose.connection.name || "gyaansetu",
    },
    memory: memoryTelemetry,
    system: systemMetrics,
  });
}

module.exports = {
  pingHealth,
  getSystemHealth,
};
