const mongoose = require("mongoose")

const workoutSchema =
  new mongoose.Schema({

    user: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true
    },

    workoutName: {

      type: String,

      required: true
    },

    duration: {

      type: Number,

      required: true
    },

    caloriesBurned: {

      type: Number,

      required: true
    },

    category: {

      type: String,

      default: "Strength"
    },

    intensity: {

      type: String,

      default: "Medium"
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

module.exports =
  mongoose.model(
    "Workout",
    workoutSchema
  )
