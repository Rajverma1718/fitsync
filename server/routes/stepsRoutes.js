const express = require("express")

const router = express.Router()

const {
  addSteps,
  getSteps,
  getTodaySteps,
  updateSteps,
  deleteSteps
} = require("../controllers/stepsController")

const protect =
  require("../middleware/authMiddleware")


// ============================================================
// ADD / UPDATE DAILY STEPS
// ============================================================

router.post(
  "/",
  protect,
  addSteps
)


// ============================================================
// GET ALL STEPS
// ============================================================

router.get(
  "/",
  protect,
  getSteps
)


// ============================================================
// GET TODAY'S STEPS
// ============================================================

router.get(
  "/today",
  protect,
  getTodaySteps
)


// ============================================================
// UPDATE STEPS
// ============================================================

router.put(
  "/:id",
  protect,
  updateSteps
)


// ============================================================
// DELETE STEPS
// ============================================================

router.delete(
  "/:id",
  protect,
  deleteSteps
)


module.exports = router