const express = require("express")

const {
  addWater,
  getWater,
  deleteWater,
  updateWater
} = require("../controllers/waterController")

const protect = require("../middleware/authMiddleware")

const router = express.Router()

// ADD WATER
router.post("/", protect, addWater)

// GET WATER
router.get("/", protect, getWater)

// DELETE WATER
router.delete("/:id", protect, deleteWater)

// UPDATE WATER
router.put("/:id", protect, updateWater)

module.exports = router