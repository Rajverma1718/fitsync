const express = require("express")

const {
  addSleep,
  getSleep,
  deleteSleep,
  updateSleep
} = require("../controllers/sleepController")

const protect = require("../middleware/authMiddleware")

const router = express.Router()

// ADD SLEEP
router.post("/", protect, addSleep)

// GET SLEEP
router.get("/", protect, getSleep)

// DELETE SLEEP
router.delete("/:id", protect, deleteSleep)

// UPDATE SLEEP
router.put("/:id", protect, updateSleep)

module.exports = router