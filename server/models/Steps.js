const mongoose = require("mongoose")

const stepsSchema = new mongoose.Schema(
  {
    // ==========================================================
    // USER
    // ==========================================================

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // ==========================================================
    // DAILY STEPS
    // ==========================================================

    steps: {
      type: Number,
      required: true,
      min: 0
    },

    // ==========================================================
    // DAILY STEP GOAL
    // ==========================================================

    goal: {
      type: Number,
      required: true,
      default: 8000,
      min: 1
    },

    // ==========================================================
    // DATE
    // ==========================================================

    date: {
      type: Date,
      required: true,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
)


// ============================================================
// INDEX
// ============================================================
// Keeps step records organized per user and date.
// ============================================================

stepsSchema.index({
  user: 1,
  date: 1
})


module.exports =
  mongoose.model(
    "Steps",
    stepsSchema
  )