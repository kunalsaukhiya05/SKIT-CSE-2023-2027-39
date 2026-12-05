const mongoose = require("mongoose");

/**
 * Production-ready MongoDB Atlas connection layer with pooling, timeouts,
 * Atlas SRV write-concern options, and graceful shutdown support.
 * Updated Week 18 — Manish Regar | Remote Classroom for Rural Colleges
 */
const DBConnection = async () => {
  const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/remote-classroom";
  const isAtlas = mongoUri.startsWith("mongodb+srv://");

  mongoose.connection.on("disconnected", () => {
    console.warn("[DB] MongoDB connection lost. Attempting reconnect...");
  });

  mongoose.connection.on("reconnected", () => {
    console.log("[DB] MongoDB reconnected successfully.");
  });

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      heartbeatFrequencyMS: 10000,
      maxPoolSize: 20,
      minPoolSize: 2,
      retryWrites: true,
      w: "majority",
    });
    console.log(`DataBase Connected (${isAtlas ? "Atlas SRV" : "Local"}): ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.error("Error In DataBase Connection:", err.message);
    return null;
  }
};

const closeDBConnection = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
    console.log("Database connection closed gracefully.");
  }
};

module.exports = DBConnection;
module.exports.closeDBConnection = closeDBConnection;
