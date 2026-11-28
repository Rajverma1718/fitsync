const mongoose = require("mongoose")


// ============================================================
// NOTE SCHEMA
// ============================================================

const noteSchema = new mongoose.Schema(
  {
    // ==========================================================
    // NOTE OWNER
    // ==========================================================

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },


    // ==========================================================
    // NOTE CONTENT
    // ==========================================================

    content: {
      type: String,
      required: true,
      trim: true
    },


    // ==========================================================
    // NOTE DATE
    // ==========================================================

    date: {
      type: Date,
      required: true,
      default: Date.now,
      index: true
    },


    // ==========================================================
    // AUTOMATIC EXPIRY
    // ==========================================================
    // MongoDB will automatically remove the document when
    // expiresAt reaches the current time.
    //
    // Default = 30 days from creation.
    // ==========================================================

    expiresAt: {
      type: Date,

      required: true,

      default: () =>
        new Date(
          Date.now() +
          30 * 24 * 60 * 60 * 1000
        ),

      index: {
        expireAfterSeconds: 0
      }
    }

  },

  {
    timestamps: true
  }
)


// ============================================================
// INDEX FOR USER + DATE
// ============================================================

noteSchema.index({
  user: 1,
  date: -1
})


// ============================================================
// MODEL
// ============================================================

module.exports =
  mongoose.model(
    "Note",
    noteSchema
  )