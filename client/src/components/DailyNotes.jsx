import { useEffect, useState } from "react"

import {
  addNote,
  getNotes,
  updateNote,
  deleteNote
} from "../api/notesApi"

import {
  NotebookPen,
  Plus,
  Save,
  Pencil,
  Trash2,
  X,
  CalendarDays,
  Clock3,
  Sparkles,
  FileText,
  CheckCircle2,
  AlertCircle
} from "lucide-react"


const DailyNotes = () => {

  const [content, setContent] =
    useState("")

  const [notes, setNotes] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [saving, setSaving] =
    useState(false)

  const [editingId, setEditingId] =
    useState(null)

  const [error, setError] =
    useState("")

  const [success, setSuccess] =
    useState("")


  // ==========================================================
  // LOAD NOTES
  // ==========================================================

  const loadNotes = async () => {

    try {

      setLoading(true)

      setError("")

      const response =
        await getNotes()

      setNotes(
        Array.isArray(response?.notes)
          ? response.notes
          : []
      )

    }

    catch (err) {

      console.error(
        "Load Notes Error:",
        err
      )

      setError(
        err?.response?.data?.message ||
        "Failed to load notes."
      )

    }

    finally {

      setLoading(false)

    }

  }


  // ==========================================================
  // LOAD ON COMPONENT MOUNT
  // ==========================================================

  useEffect(() => {

    loadNotes()

  }, [])


  // ==========================================================
  // SAVE / UPDATE NOTE
  // ==========================================================

  const handleSave = async () => {

    if (!content.trim()) {

      setError(
        "Please write something before saving."
      )

      setSuccess("")

      return

    }


    try {

      setSaving(true)

      setError("")

      setSuccess("")


      // ======================================================
      // UPDATE EXISTING NOTE
      // ======================================================

      if (editingId) {

        const response =
          await updateNote(
            editingId,
            {
              content:
                content.trim()
            }
          )


        setNotes(
          (previousNotes) =>
            previousNotes.map(
              (note) =>
                note._id === editingId
                  ? response.note
                  : note
            )
        )


        setEditingId(null)

        setContent("")

        setSuccess(
          "Note updated successfully."
        )

        return

      }


      // ======================================================
      // CREATE NEW NOTE
      // ======================================================

      const response =
        await addNote({
          content:
            content.trim()
        })


      if (response?.note) {

        setNotes(
          (previousNotes) => [
            response.note,
            ...previousNotes
          ]
        )

      }


      setContent("")

      setSuccess(
        "Daily note saved successfully."
      )

    }

    catch (err) {

      console.error(
        "Save Note Error:",
        err
      )

      setError(
        err?.response?.data?.message ||
        "Failed to save note."
      )

    }

    finally {

      setSaving(false)

    }

  }


  // ==========================================================
  // START EDITING
  // ==========================================================

  const handleEdit = (note) => {

    setEditingId(
      note._id
    )

    setContent(
      note.content || ""
    )

    setError("")

    setSuccess("")


    window.scrollTo({

      top: 0,

      behavior: "smooth"

    })

  }


  // ==========================================================
  // CANCEL EDIT
  // ==========================================================

  const handleCancelEdit = () => {

    setEditingId(null)

    setContent("")

    setError("")

    setSuccess("")

  }


  // ==========================================================
  // DELETE NOTE
  // ==========================================================

  const handleDelete = async (id) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this note?"
      )


    if (!confirmed) {

      return

    }


    try {

      setError("")

      setSuccess("")


      await deleteNote(id)


      setNotes(
        (previousNotes) =>
          previousNotes.filter(
            (note) =>
              note._id !== id
          )
      )


      if (editingId === id) {

        setEditingId(null)

        setContent("")

      }


      setSuccess(
        "Note deleted successfully."
      )

    }

    catch (err) {

      console.error(
        "Delete Note Error:",
        err
      )

      setError(
        err?.response?.data?.message ||
        "Failed to delete note."
      )

    }

  }


  // ==========================================================
  // FORMAT DATE
  // ==========================================================

  const formatDate = (date) => {

    if (!date) {

      return ""

    }


    return new Date(
      date
    ).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }
    )

  }


  // ==========================================================
  // FORMAT TIME
  // ==========================================================

  const formatTime = (date) => {

    if (!date) {

      return ""

    }


    return new Date(
      date
    ).toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit"
      }
    )

  }


  // ==========================================================
  // TODAY
  // ==========================================================

  const today =
    new Date().toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }
    )


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <div className="min-h-screen bg-black text-white">

      {/* ====================================================
          BACKGROUND
          ==================================================== */}

      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute top-20 left-10 w-80 h-80 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      </div>


      {/* ====================================================
          MAIN CONTAINER
          ==================================================== */}

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-24">


        {/* ==================================================
            HEADER
            ================================================== */}

        <div className="text-center mb-12">

          <div className="flex justify-center mb-6">

            <div className="relative">

              <div className="absolute inset-0 bg-green-500/20 blur-2xl rounded-full"></div>

              <div className="relative bg-zinc-900 border border-green-500/40 p-5 rounded-3xl shadow-[0_0_40px_rgba(34,197,94,0.15)]">

                <NotebookPen
                  size={48}
                  className="text-green-400"
                />

              </div>

            </div>

          </div>


          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-green-400 tracking-tight">

            Daily Notes

          </h1>


          <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto mt-5 leading-relaxed">

            Record your daily thoughts, fitness
            progress, goals, achievements and
            personal reflections.

          </p>


          <div className="flex items-center justify-center gap-2 mt-5 text-zinc-500">

            <CalendarDays
              size={17}
              className="text-green-400"
            />

            <span>
              {today}
            </span>

          </div>

        </div>


        {/* ==================================================
            STATS
            ================================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">


          {/* TOTAL NOTES */}

          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4">

            <div className="bg-green-500/10 p-3 rounded-xl">

              <FileText
                size={25}
                className="text-green-400"
              />

            </div>


            <div>

              <p className="text-zinc-500 text-sm">

                Notes Saved

              </p>

              <p className="text-2xl font-bold text-white">

                {notes.length}

              </p>

            </div>

          </div>


          {/* RETENTION */}

          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4">

            <div className="bg-cyan-500/10 p-3 rounded-xl">

              <Clock3
                size={25}
                className="text-cyan-400"
              />

            </div>


            <div>

              <p className="text-zinc-500 text-sm">

                Note History

              </p>

              <p className="text-2xl font-bold text-white">

                30 Days

              </p>

            </div>

          </div>


          {/* PERSONAL JOURNAL */}

          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4">

            <div className="bg-purple-500/10 p-3 rounded-xl">

              <Sparkles
                size={25}
                className="text-purple-400"
              />

            </div>


            <div>

              <p className="text-zinc-500 text-sm">

                Journal

              </p>

              <p className="text-2xl font-bold text-white">

                Personal

              </p>

            </div>

          </div>

        </div>


        {/* ==================================================
            ALERTS
            ================================================== */}

        {error && (

          <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-2xl px-5 py-4 flex items-start gap-3">

            <AlertCircle
              size={22}
              className="text-red-400 mt-0.5 shrink-0"
            />

            <p className="text-red-300">

              {error}

            </p>

          </div>

        )}


        {success && (

          <div className="mb-6 bg-green-500/10 border border-green-500/30 rounded-2xl px-5 py-4 flex items-start gap-3">

            <CheckCircle2
              size={22}
              className="text-green-400 mt-0.5 shrink-0"
            />

            <p className="text-green-300">

              {success}

            </p>

          </div>

        )}


        {/* ==================================================
            NOTE EDITOR
            ================================================== */}

        <section className="bg-zinc-900/90 border border-green-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl mb-12">


          {/* EDITOR HEADER */}

          <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">

            <div className="flex items-center gap-4">

              <div className="bg-green-500/10 p-3 rounded-2xl">

                {editingId ? (

                  <Pencil
                    size={25}
                    className="text-green-400"
                  />

                ) : (

                  <Plus
                    size={25}
                    className="text-green-400"
                  />

                )}

              </div>


              <div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white">

                  {editingId
                    ? "Edit Your Note"
                    : "Write Today's Note"
                  }

                </h2>


                <p className="text-zinc-500 mt-1">

                  {editingId
                    ? "Update your existing note."
                    : "Capture what happened today."
                  }

                </p>

              </div>

            </div>


            <div className="flex items-center gap-2 text-zinc-500 text-sm">

              <CalendarDays
                size={16}
              />

              Today

            </div>

          </div>


          {/* TEXTAREA */}

          <div className="relative">

            <textarea
              value={content}
              onChange={(e) => {

                setContent(
                  e.target.value
                )

                setError("")

                setSuccess("")

              }}
              placeholder="Write about your workout, nutrition, mood, progress, goals, achievements or anything you want to remember..."
              rows={8}
              className="
                w-full
                resize-y
                min-h-[220px]
                bg-black
                border
                border-zinc-800
                focus:border-green-500/60
                rounded-2xl
                p-5
                text-white
                placeholder:text-zinc-600
                text-base
                leading-7
                outline-none
                transition
                duration-300
                focus:ring-2
                focus:ring-green-500/10
              "
            />

          </div>


          {/* CHARACTER / ACTION AREA */}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-5">

            <div className="text-sm text-zinc-600">

              {content.length}
              {" "}
              characters

            </div>


            <div className="flex items-center gap-3">


              {/* CANCEL */}

              {editingId && (

                <button
                  onClick={
                    handleCancelEdit
                  }
                  className="
                    px-5
                    py-3
                    rounded-xl
                    border
                    border-zinc-700
                    text-zinc-300
                    hover:bg-zinc-800
                    transition
                    flex
                    items-center
                    gap-2
                    font-semibold
                  "
                >

                  <X
                    size={18}
                  />

                  Cancel

                </button>

              )}


              {/* SAVE */}

              <button
                onClick={handleSave}
                disabled={
                  saving ||
                  !content.trim()
                }
                className="
                  px-6
                  py-3
                  rounded-xl
                  bg-green-500
                  hover:bg-green-400
                  disabled:bg-zinc-700
                  disabled:text-zinc-500
                  disabled:cursor-not-allowed
                  text-black
                  transition
                  flex
                  items-center
                  justify-center
                  gap-2
                  font-bold
                  shadow-lg
                  shadow-green-500/10
                "
              >

                {saving ? (

                  <>
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></span>

                    Saving...

                  </>

                ) : (

                  <>
                    <Save
                      size={18}
                    />

                    {editingId
                      ? "Update Note"
                      : "Save Note"
                    }

                  </>

                )}

              </button>

            </div>

          </div>

        </section>


        {/* ==================================================
            NOTES HISTORY
            ================================================== */}

        <section>


          {/* SECTION HEADER */}

          <div className="flex items-end justify-between gap-4 mb-6">

            <div>

              <div className="flex items-center gap-3">

                <FileText
                  size={28}
                  className="text-green-400"
                />

                <h2 className="text-3xl sm:text-4xl font-bold text-white">

                  Your Notes

                </h2>

              </div>


              <p className="text-zinc-500 mt-2">

                Your recent personal journal entries

              </p>

            </div>


            <div className="hidden sm:flex items-center gap-2 text-zinc-500 text-sm">

              <Clock3
                size={16}
              />

              Last 30 days

            </div>

          </div>


          {/* LOADING */}

          {loading ? (

            <div className="bg-zinc-900/80 border border-zinc-800 rounded-3xl p-12 text-center">

              <div className="w-10 h-10 border-4 border-zinc-700 border-t-green-400 rounded-full animate-spin mx-auto mb-5"></div>

              <p className="text-zinc-400">

                Loading your notes...

              </p>

            </div>

          ) : notes.length === 0 ? (

            /* =================================================
               EMPTY STATE
               ================================================= */

            <div className="bg-zinc-900/80 border border-dashed border-zinc-700 rounded-3xl p-12 sm:p-16 text-center">

              <div className="bg-green-500/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">

                <NotebookPen
                  size={38}
                  className="text-green-400"
                />

              </div>


              <h3 className="text-2xl font-bold text-white mb-3">

                No Notes Yet

              </h3>


              <p className="text-zinc-500 max-w-md mx-auto leading-relaxed">

                Your daily notes will appear here.
                Start by writing your first entry
                above.

              </p>

            </div>

          ) : (

            /* =================================================
               NOTES LIST
               ================================================= */

            <div className="space-y-5">

              {notes.map(
                (note, index) => (

                  <article
                    key={note._id}
                    className="
                      group
                      bg-zinc-900/90
                      border
                      border-zinc-800
                      hover:border-green-500/30
                      rounded-3xl
                      p-6
                      sm:p-7
                      transition-all
                      duration-300
                      hover:shadow-[0_0_30px_rgba(34,197,94,0.08)]
                    "
                  >

                    {/* TOP */}

                    <div className="flex items-start justify-between gap-4">


                      {/* DATE */}

                      <div className="flex items-center gap-3">

                        <div className="bg-green-500/10 p-3 rounded-xl">

                          <CalendarDays
                            size={20}
                            className="text-green-400"
                          />

                        </div>


                        <div>

                          <p className="font-bold text-white">

                            {formatDate(
                              note.date
                            )}

                          </p>


                          <div className="flex items-center gap-2 text-xs text-zinc-600 mt-1">

                            <Clock3
                              size={13}
                            />

                            {formatTime(
                              note.date
                            )}

                          </div>

                        </div>

                      </div>


                      {/* NUMBER */}

                      <div className="text-xs text-zinc-700 font-semibold">

                        #{notes.length - index}

                      </div>

                    </div>


                    {/* DIVIDER */}

                    <div className="h-px bg-zinc-800 my-5"></div>


                    {/* CONTENT */}

                    <p className="text-zinc-300 text-base sm:text-lg leading-8 whitespace-pre-wrap break-words">

                      {note.content}

                    </p>


                    {/* ACTIONS */}

                    <div className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-zinc-800">


                      {/* EDIT */}

                      <button
                        onClick={() =>
                          handleEdit(note)
                        }
                        className="
                          px-4
                          py-2.5
                          rounded-xl
                          bg-zinc-800
                          hover:bg-green-500/10
                          text-zinc-300
                          hover:text-green-400
                          border
                          border-zinc-700
                          hover:border-green-500/30
                          transition
                          flex
                          items-center
                          gap-2
                          font-semibold
                        "
                      >

                        <Pencil
                          size={17}
                        />

                        Edit

                      </button>


                      {/* DELETE */}

                      <button
                        onClick={() =>
                          handleDelete(
                            note._id
                          )
                        }
                        className="
                          px-4
                          py-2.5
                          rounded-xl
                          bg-zinc-800
                          hover:bg-red-500/10
                          text-zinc-300
                          hover:text-red-400
                          border
                          border-zinc-700
                          hover:border-red-500/30
                          transition
                          flex
                          items-center
                          gap-2
                          font-semibold
                        "
                      >

                        <Trash2
                          size={17}
                        />

                        Delete

                      </button>


                      {/* STATUS */}

                      <div className="ml-auto hidden sm:flex items-center gap-2 text-xs text-zinc-600">

                        <CheckCircle2
                          size={15}
                          className="text-green-500"
                        />

                        Saved

                      </div>

                    </div>

                  </article>

                )
              )}

            </div>

          )}

        </section>


        {/* ==================================================
            FOOTER INFO
            ================================================== */}

        <div className="mt-10 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">

          <div className="bg-cyan-500/10 p-3 rounded-xl shrink-0">

            <Clock3
              size={22}
              className="text-cyan-400"
            />

          </div>


          <div>

            <h3 className="font-semibold text-zinc-200">

              30-Day Note History

            </h3>


            <p className="text-sm text-zinc-500 mt-1">

              Your recent daily notes are retained
              as part of your personal fitness journal.

            </p>

          </div>

        </div>

      </div>

    </div>

  )

}


export default DailyNotes