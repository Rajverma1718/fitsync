const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getActivityPrediction,
} = require("../controllers/mlController");

// ==================================================
// ML ACTIVITY PREDICTION
// ==================================================

router.get(
  "/activity-prediction",
  protect,
  getActivityPrediction
);

// ==================================================
// EXPORT ROUTER
// ==================================================

module.exports = router;