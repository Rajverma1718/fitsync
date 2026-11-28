import axios from "./axios"

// ============================================================
// ADD NOTE
// ============================================================
export const addNote = async (noteData) => {
  const response = await axios.post(
    "/notes",
    noteData
  )

  return response.data
}


// ============================================================
// GET USER NOTES
// ============================================================
export const getNotes = async () => {
  const response = await axios.get(
    "/notes"
  )

  return response.data
}


// ============================================================
// UPDATE NOTE
// ============================================================
export const updateNote = async (
  id,
  noteData
) => {
  const response = await axios.put(
    `/notes/${id}`,
    noteData
  )

  return response.data
}


// ============================================================
// DELETE NOTE
// ============================================================
export const deleteNote = async (id) => {
  const response = await axios.delete(
    `/notes/${id}`
  )

  return response.data
}