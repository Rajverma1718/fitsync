const express = require("express")
const protect = require("../middleware/authMiddleware")
const { saveDailyEntry, getTodaySummary } = require("../controllers/dailyEntryController")
const router = express.Router()
router.get("/today", protect, getTodaySummary)
router.post("/", protect, saveDailyEntry)
module.exports = router
