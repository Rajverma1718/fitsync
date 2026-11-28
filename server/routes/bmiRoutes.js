const express = require("express")

const {
  addBMI,
  getBMI,
  deleteBMI
} = require("../controllers/bmiController")

const protect = require("../middleware/authMiddleware")

const router = express.Router()

// ADD BMI
router.post("/", protect, addBMI)

// GET BMI
router.get("/", protect, getBMI)

// DELETE BMI
router.delete("/:id", protect, deleteBMI)

module.exports = router