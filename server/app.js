// Sprint 4: Final server configuration [Kunal Saukhiya]
const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const cookieParser = require("cookie-parser");
const cors = require("cors");
const port = process.env.PORT || 4000;
const DBConnection = require("./DB/DB.connection");
const cloudinary = require("cloudinary").v2;
const fileUpload = require("express-fileupload");
const { requestLogger } = require("./middleware/requestLogger");
const { responseCacheHeaders } = require("./middleware/responseCacheHeaders");
const { gracefulPayloadGuard } = require("./utils/gracefulPayloadGuard");

// Route imports
const studentRoute = require("./routes/student.route");
const teacherRoute = require("./routes/teacher.route");
const classRouter = require("./routes/class.route");
const assignmentRouter = require("./routes/assignment.route");
const resourceRouter = require("./routes/resource.route");
const noteRouter = require("./routes/note.route");
const attendanceRouter = require("./routes/attendance.route");
const notificationRouter = require("./routes/notification.route");
const adminRouter = require("./routes/admin.route");
const aiRouter = require("./routes/ai.route");
const chatbotRouter = require("./routes/chatbot.route");
const telemetryRouter = require("./routes/telemetry.route");
const syncAuditRouter = require("./routes/syncAudit.route");
const ruralAnalyticsRouter = require("./routes/ruralAnalytics.route");
const networkAuditRouter = require("./routes/networkAudit.route");
const healthCheckRouter = require("./routes/healthCheck.route");

// Database Connection
DBConnection();

// Middleware
app.use(requestLogger());
app.use(responseCacheHeaders());
app.use(gracefulPayloadGuard());
app.use(cookieParser());
app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// API Routes
app.use("/api/student", studentRoute);
app.use("/api/teacher", teacherRoute);
app.use("/api/class", classRouter);
app.use("/api/assignment", assignmentRouter);
app.use("/api/resource", resourceRouter);
app.use("/api/notes", noteRouter);
app.use("/api/attendance", attendanceRouter);
app.use("/api/notification", notificationRouter);
app.use("/api/admin", adminRouter);
app.use("/api/ai", aiRouter);
app.use("/api/chatbot", chatbotRouter);
app.use("/api/telemetry", telemetryRouter);
app.use("/api/sync-audit", syncAuditRouter);
app.use("/api/rural-analytics", ruralAnalyticsRouter);
app.use("/api/network-audit", networkAuditRouter);
app.use("/api/health", healthCheckRouter);

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Remote Classroom for Rural Colleges — API Server Running",
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({
    message: "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

const server = app.listen(port, () => {
  console.log(`Server running on port ${port} [${process.env.NODE_ENV || "development"}]`);
});

// Graceful shutdown for production deployment restarts [Manish Regar]
const handleGracefulShutdown = async (signal) => {
  console.log(`\n[Server] Received ${signal}. Closing HTTP server and MongoDB connection...`);
  server.close(async () => {
    try {
      if (typeof DBConnection.closeDBConnection === "function") {
        await DBConnection.closeDBConnection();
      }
      process.exit(0);
    } catch (err) {
      console.error("[Server] Error during graceful shutdown:", err.message);
      process.exit(1);
    }
  });
};

process.on("SIGINT", () => handleGracefulShutdown("SIGINT"));
process.on("SIGTERM", () => handleGracefulShutdown("SIGTERM"));




