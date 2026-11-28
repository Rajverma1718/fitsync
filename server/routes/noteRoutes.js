const express = require("express")

const router = express.Router()

const {
  addNote,
  getNotes,
  updateNote,
  deleteNote
} = require("../controllers/noteController")

const protect = require("../middleware/authMiddleware")


// ============================================================
// DAILY NOTES ROUTES
// ============================================================

// Create a new note
router.post("/", protect, addNote)

// Get logged-in user's notes
router.get("/", protect, getNotes)

// Update a note
router.put("/:id", protect, updateNote)

// Delete a note
router.delete("/:id", protect, deleteNote)


module.exports = router