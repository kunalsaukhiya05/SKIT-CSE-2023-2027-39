// server/routes/healthCheck.route.js
// Week 16 — Health check and network diagnostic routes
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

const express = require("express");
const router = express.Router();

const {
  pingHealth,
  getSystemHealth,
} = require("../contollers/healthCheck.controller");

// Lightweight probe for low-bandwidth rural ping/RTT tests
router.get("/ping", pingHealth);

// Detailed platform health audit
router.get("/", getSystemHealth);

module.exports = router;
