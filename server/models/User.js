const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({

  // =========================
  // BASIC INFO
  // =========================
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  // =========================
  // PROFILE INFO
  // =========================
  age: {
    type: Number,
    default: 0
  },

  gender: {
    type: String,
    default: "Male"
  },

  height: {
    type: Number,
    default: 0
  },

  weight: {
    type: Number,
    default: 0
  },

  goal: {
    type: String,
    default: "Muscle Gain"
  },

  profileImage: {
    type: String,
    default: ""
  },

  // =========================
  // FITNESS TARGETS
  // =========================
  targetCalories: {
    type: Number,
    default: 2500
  },

  targetWater: {
    type: Number,
    default: 4
  },

  targetSleep: {
    type: Number,
    default: 8
  },

  // =========================
  // USER STATS
  // =========================
  totalCalories: {
    type: Number,
    default: 0
  },

  totalWater: {
    type: Number,
    default: 0
  },

  totalWorkouts: {
    type: Number,
    default: 0
  },

  streak: {
    type: Number,
    default: 0
  },

  fitnessScore: {
    type: Number,
    default: 0
  },

  // =========================
  // LOGIN TRACKING
  // =========================
  lastLogin: {
    type: Date,
    default: Date.now
  }

}, {
  timestamps: true
})

module.exports =
  mongoose.model(
    "User",
    userSchema
  )