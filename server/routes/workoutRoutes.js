const express = require("express")

const {
  addWorkout,
  getWorkouts,
  deleteWorkout,
  updateWorkout
} = require("../controllers/workoutController")

const protect = require("../middleware/authMiddleware")

const router = express.Router()

// ADD WORKOUT
router.post("/", protect, addWorkout)

// GET WORKOUTS
router.get("/", protect, getWorkouts)

// DELETE WORKOUT
router.delete("/:id", protect, deleteWorkout)

// UPDATE WORKOUT
router.put("/:id", protect, updateWorkout)

module.exports = router