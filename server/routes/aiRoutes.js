const express = require("express")

const {
  aiChat
} = require("../controllers/aiController")

const protect = require("../middleware/authMiddleware")

const router = express.Router()

// AI CHAT
router.post("/chat", protect, aiChat)

module.exports = router