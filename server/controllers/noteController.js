const Note = require("../models/Note")

// ============================================================
// ADD NOTE
// ============================================================
const addNote = async (req, res) => {
  try {
    const { content, date } = req.body

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Note content is required."
      })
    }

    const note = await Note.create({
      user: req.user,
      content: content.trim(),
      date: date ? new Date(date) : new Date()
    })

    res.status(201).json({
      success: true,
      message: "Note saved successfully.",
      note
    })
  } catch (error) {
    console.error("Add Note Error:", error)

    res.status(500).json({
      success: false,
      message: "Failed to save note.",
      error: error.message
    })
  }
}


// ============================================================
// GET USER NOTES
// ============================================================
const getNotes = async (req, res) => {
  try {
    const thirtyDaysAgo = new Date(
      Date.now() - 30 * 24 * 60 * 60 * 1000
    )

    const notes = await Note.find({
      user: req.user,
      date: { $gte: thirtyDaysAgo }
    }).sort({
      date: -1
    })

    res.status(200).json({
      success: true,
      count: notes.length,
      notes
    })
  } catch (error) {
    console.error("Get Notes Error:", error)

    res.status(500).json({
      success: false,
      message: "Failed to fetch notes.",
      error: error.message
    })
  }
}


// ============================================================
// UPDATE NOTE
// ============================================================
const updateNote = async (req, res) => {
  try {
    const { id } = req.params
    const { content } = req.body

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Note content is required."
      })
    }

    const note = await Note.findOneAndUpdate(
      {
        _id: id,
        user: req.user
      },
      {
        content: content.trim()
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found."
      })
    }

    res.status(200).json({
      success: true,
      message: "Note updated successfully.",
      note
    })
  } catch (error) {
    console.error("Update Note Error:", error)

    res.status(500).json({
      success: false,
      message: "Failed to update note.",
      error: error.message
    })
  }
}


// ============================================================
// DELETE NOTE
// ============================================================
const deleteNote = async (req, res) => {
  try {
    const { id } = req.params

    const note = await Note.findOneAndDelete({
      _id: id,
      user: req.user
    })

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found."
      })
    }

    res.status(200).json({
      success: true,
      message: "Note deleted successfully."
    })
  } catch (error) {
    console.error("Delete Note Error:", error)

    res.status(500).json({
      success: false,
      message: "Failed to delete note.",
      error: error.message
    })
  }
}


// ============================================================
// EXPORTS
// ============================================================
module.exports = {
  addNote,
  getNotes,
  updateNote,
  deleteNote
}