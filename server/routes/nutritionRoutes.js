const express = require("express")

const {
  addNutrition,
  getNutrition,
  deleteNutrition,
  updateNutrition
} = require("../controllers/nutritionController")

const protect = require("../middleware/authMiddleware")

const router = express.Router()

// ADD NUTRITION
router.post("/", protect, addNutrition)

// GET NUTRITION
router.get("/", protect, getNutrition)

// DELETE NUTRITION
router.delete("/:id", protect, deleteNutrition)

// UPDATE NUTRITION
router.put("/:id", protect, updateNutrition)

module.exports = router