const mongoose = require("mongoose")

const sleepSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  hours: {
    type: Number,
    required: true
  },

  quality: {
    type: String,
    required: true
  },

  startTime: {
    type: String,
    default: ""
  },

  endTime: {
    type: String,
    default: ""
  },

  source: {
    type: String,
    default: "manual"
  },

  date: {
    type: Date,
    default: Date.now
  }

}, {
  timestamps: true
})

module.exports = mongoose.model("Sleep", sleepSchema)
