const mongoose = require("mongoose")

const waterSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  amount: {
    type: Number,
    required: true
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

module.exports = mongoose.model("Water", waterSchema)
