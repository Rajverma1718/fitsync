const mongoose = require("mongoose")

const nutritionSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  mealName: {
    type: String,
    required: true
  },

  calories: {
    type: Number,
    required: true
  },

  protein: {
    type: Number,
    required: true
  },

  carbs: {
    type: Number,
    required: true
  },

  fats: {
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

module.exports = mongoose.model("Nutrition", nutritionSchema)
