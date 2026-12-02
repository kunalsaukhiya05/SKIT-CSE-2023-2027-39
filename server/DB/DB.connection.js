const mongoose = require("mongoose");

/**
 * Production-ready MongoDB connection layer with pooling, timeouts,
 * and graceful shutdown support.
 * Updated Week 17 — Manish Regar | Remote Classroom for Rural Colleges
 */
const DBConnection = async () => {
  const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/remote-classroom";

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      maxPoolSize: 20,
      minPoolSize: 2,
    });
    console.log(`DataBase Connected: ${conn.connection.host}`);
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
