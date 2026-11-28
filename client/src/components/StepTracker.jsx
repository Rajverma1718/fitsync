import {
  useEffect,
  useState
} from "react"

import {
  addSteps,
  getSteps
} from "../api/stepsApi"


function StepTracker() {

  // ==========================================================
  // STATE
  // ==========================================================

  const [steps, setSteps] =
    useState("")

  const [goal, setGoal] =
    useState(8000)

  const [todayRecord, setTodayRecord] =
    useState(null)

  const [loading, setLoading] =
    useState(true)

  const [saving, setSaving] =
    useState(false)

  const [message, setMessage] =
    useState("")

  const [error, setError] =
    useState("")


  // ==========================================================
  // LOAD TODAY'S STEPS
  // ==========================================================

  const loadSteps = async () => {

    try {

      setLoading(true)

      setError("")

      const response =
        await getSteps()

      const records =
        Array.isArray(response)
          ? response
          : response?.steps || []


      // ------------------------------------------------------
      // FIND TODAY'S RECORD
      // ------------------------------------------------------

      const today =
        new Date()

      const todayKey =
        today.toDateString()


      const record =
        records.find((item) => {

          if (!item?.date) {
            return false
          }

          const recordDate =
            new Date(item.date)

          return (
            recordDate.toDateString() ===
            todayKey
          )
        })


      if (record) {

        setTodayRecord(record)

        setSteps(
          record.steps ?? 0
        )

        setGoal(
          record.goal || 8000
        )

      } else {

        setTodayRecord(null)

        setSteps(0)

        setGoal(8000)
      }

    } catch (err) {

      console.error(
        "Load Steps Error:",
        err
      )

      setError(
        err?.response?.data?.message ||
        "Failed to load steps."
      )

    } finally {

      setLoading(false)
    }
  }


  // ==========================================================
  // INITIAL LOAD
  // ==========================================================

  useEffect(() => {

    loadSteps()

  }, [])


  // ==========================================================
  // SAVE STEPS
  // ==========================================================

  const handleSave = async () => {

    setMessage("")

    setError("")


    const stepCount =
      Number(steps)

    const stepGoal =
      Number(goal)


    // --------------------------------------------------------
    // VALIDATION
    // --------------------------------------------------------

    if (
      steps === "" ||
      Number.isNaN(stepCount) ||
      stepCount < 0
    ) {

      setError(
        "Please enter a valid step count."
      )

      return
    }


    if (
      Number.isNaN(stepGoal) ||
      stepGoal <= 0
    ) {

      setError(
        "Please enter a valid step goal."
      )

      return
    }


    // --------------------------------------------------------
    // SAVE TO BACKEND
    // --------------------------------------------------------

    try {

      setSaving(true)


      const response =
        await addSteps({

          steps:
            stepCount,

          goal:
            stepGoal,

          date:
            new Date().toISOString()
        })


      if (response?.steps) {

        setTodayRecord(
          response.steps
        )

        setSteps(
          response.steps.steps
        )

        setGoal(
          response.steps.goal
        )
      }


      setMessage(
        "Today's steps saved successfully."
      )

    } catch (err) {

      console.error(
        "Save Steps Error:",
        err
      )

      setError(
        err?.response?.data?.message ||
        "Failed to save steps."
      )

    } finally {

      setSaving(false)
    }
  }


  // ==========================================================
  // CALCULATIONS
  // ==========================================================

  const currentSteps =
    Number(
      todayRecord?.steps ??
      steps ??
      0
    )


  const currentGoal =
    Number(
      todayRecord?.goal ??
      goal ??
      8000
    )


  const progress =
    currentGoal > 0
      ? Math.min(
          (currentSteps /
            currentGoal) *
            100,
          100
        )
      : 0


  const remaining =
    Math.max(
      currentGoal -
        currentSteps,
      0
    )


  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {

    return (

      <div className="px-10 py-24">

        <div className="max-w-2xl mx-auto text-center">

          <p className="text-gray-400 text-xl">
            Loading your steps...
          </p>

        </div>

      </div>
    )
  }


  // ==========================================================
  // UI
  // ==========================================================

  return (

    <div className="px-10 py-24">

      {/* ====================================================
          TITLE
          ==================================================== */}

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Step Tracker
      </h1>


      {/* ====================================================
          MAIN CARD
          ==================================================== */}

      <div className="max-w-2xl mx-auto bg-white/10 border border-white/10 p-10 rounded-3xl">


        {/* ==================================================
            TODAY'S STEPS
            ================================================== */}

        <div className="text-center">

          <h2 className="text-7xl font-bold text-green-400">

            {currentSteps.toLocaleString()}

          </h2>


          <p className="text-gray-400 text-xl mt-4">
            Daily Steps
          </p>


          {/* ==================================================
              GOAL
              ================================================== */}

          <p className="text-gray-300 text-lg mt-3">

            Goal:{" "}

            {currentGoal.toLocaleString()}

            {" "}steps

          </p>


          {/* ==================================================
              PROGRESS
              ================================================== */}

          <div className="mt-8">

            <div className="flex justify-between text-sm text-gray-400 mb-2">

              <span>
                Progress
              </span>

              <span>
                {Math.round(progress)}%
              </span>

            </div>


            <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">

              <div
                className="h-full bg-green-500 rounded-full transition-all duration-500"
                style={{
                  width:
                    `${progress}%`
                }}
              />

            </div>


            <p className="text-gray-400 mt-3">

              {remaining > 0
                ? `${remaining.toLocaleString()} steps remaining`
                : "Daily goal completed 🎉"}

            </p>

          </div>

        </div>


        {/* ==================================================
            INPUT SECTION
            ================================================== */}

        <div className="mt-10">

          {/* =================================================
              STEPS INPUT
              ================================================= */}

          <label className="block text-gray-300 mb-2">

            Today's Steps

          </label>


          <input
            type="number"
            min="0"
            value={steps}
            onChange={(e) =>
              setSteps(
                e.target.value
              )
            }
            placeholder="Enter your steps"
            className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 text-white text-lg outline-none focus:border-green-500"
          />


          {/* =================================================
              GOAL INPUT
              ================================================= */}

          <label className="block text-gray-300 mb-2 mt-6">

            Daily Step Goal

          </label>


          <input
            type="number"
            min="1"
            value={goal}
            onChange={(e) =>
              setGoal(
                e.target.value
              )
            }
            placeholder="8000"
            className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 text-white text-lg outline-none focus:border-green-500"
          />


          {/* =================================================
              SAVE BUTTON
              ================================================= */}

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="w-full mt-8 bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-4 rounded-2xl text-xl font-semibold text-black transition"
          >

            {saving
              ? "Saving..."
              : todayRecord
                ? "Update Today's Steps"
                : "Save Today's Steps"}

          </button>


          {/* =================================================
              SUCCESS MESSAGE
              ================================================= */}

          {message && (

            <p className="text-green-400 text-center mt-5">

              {message}

            </p>

          )}


          {/* =================================================
              ERROR MESSAGE
              ================================================= */}

          {error && (

            <p className="text-red-400 text-center mt-5">

              {error}

            </p>

          )}

        </div>


        {/* ==================================================
            STATUS
            ================================================== */}

        <div className="mt-10 pt-8 border-t border-white/10 text-center">

          {progress >= 100 ? (

            <p className="text-green-400 text-lg font-semibold">

              🎉 You completed your daily step goal!

            </p>

          ) : (

            <p className="text-gray-400 text-lg">

              Keep moving. You are{" "}

              {Math.round(progress)}%

              {" "}towards today's goal.

            </p>

          )}

        </div>

      </div>

    </div>
  )
}


export default StepTracker