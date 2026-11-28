import React, {
  useEffect,
  useState
} from "react"

import {
  addSteps,
  getSteps,
  deleteSteps
} from "../api/stepsApi"


const DailySteps = () => {

  // ==========================================================
  // STATE
  // ==========================================================

  const [steps, setSteps] =
    useState("")

  const [goal, setGoal] =
    useState(8000)

  const [todayRecord, setTodayRecord] =
    useState(null)

  const [history, setHistory] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [saving, setSaving] =
    useState(false)

  const [error, setError] =
    useState("")

  const [message, setMessage] =
    useState("")


  // ==========================================================
  // LOAD STEPS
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

      setHistory(records)

      // ------------------------------------------------------
      // FIND TODAY'S RECORD
      // ------------------------------------------------------

      const today =
        new Date()

      const todayKey =
        today.toDateString()

      const currentRecord =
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

      if (currentRecord) {

        setTodayRecord(
          currentRecord
        )

        setSteps(
          currentRecord.steps ?? ""
        )

        setGoal(
          currentRecord.goal || 8000
        )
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


    try {

      setSaving(true)

      const response =
        await addSteps({

          steps: stepCount,

          goal: stepGoal,

          date:
            new Date().toISOString()
        })


      if (response?.steps) {

        setTodayRecord(
          response.steps
        )
      }

      setMessage(
        "Today's steps saved successfully."
      )

      await loadSteps()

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
  // DELETE TODAY'S RECORD
  // ==========================================================

  const handleDelete = async () => {

    if (!todayRecord?._id) {
      return
    }

    try {

      setError("")
      setMessage("")

      await deleteSteps(
        todayRecord._id
      )

      setTodayRecord(null)

      setSteps("")

      setMessage(
        "Today's step record deleted."
      )

      await loadSteps()

    } catch (err) {

      console.error(
        "Delete Steps Error:",
        err
      )

      setError(
        err?.response?.data?.message ||
        "Failed to delete step record."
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

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric"
      }
    )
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
          (currentSteps / currentGoal) *
            100,
          100
        )
      : 0

  const remaining =
    Math.max(
      currentGoal - currentSteps,
      0
    )


  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {

    return (
      <div
        style={{
          width: "100%",
          padding: "24px",
          boxSizing: "border-box",
          textAlign: "center"
        }}
      >
        Loading daily steps...
      </div>
    )
  }


  // ==========================================================
  // UI
  // ==========================================================

  return (

    <div
      style={{
        width: "100%",
        maxWidth: "900px",
        margin: "0 auto",
        padding: "24px",
        boxSizing: "border-box"
      }}
    >

      {/* ====================================================
          HEADER
      ==================================================== */}

      <div
        style={{
          marginBottom: "24px"
        }}
      >

        <h1
          style={{
            margin: "0 0 8px",
            fontSize: "28px"
          }}
        >
          Daily Steps
        </h1>

        <p
          style={{
            margin: 0,
            color: "#666"
          }}
        >
          Track your daily walking and
          step progress.
        </p>

      </div>


      {/* ====================================================
          TODAY CARD
      ==================================================== */}

      <div
        style={{
          padding: "24px",
          borderRadius: "16px",
          border: "1px solid #e5e7eb",
          marginBottom: "20px"
        }}
      >

        <h2
          style={{
            marginTop: 0
          }}
        >
          Today's Progress
        </h2>


        <div
          style={{
            fontSize: "32px",
            fontWeight: "700",
            marginBottom: "6px"
          }}
        >
          {currentSteps.toLocaleString()}
          {" "}
          /
          {" "}
          {currentGoal.toLocaleString()}
          {" "}
          steps
        </div>


        <div
          style={{
            fontSize: "20px",
            fontWeight: "600",
            marginBottom: "16px"
          }}
        >
          {Math.round(progress)}%
        </div>


        {/* PROGRESS BAR */}

        <div
          style={{
            width: "100%",
            height: "12px",
            background:
              "#e5e7eb",
            borderRadius: "20px",
            overflow: "hidden",
            marginBottom: "12px"
          }}
        >

          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background:
                "#111827",
              borderRadius: "20px",
              transition:
                "width 0.3s ease"
            }}
          />

        </div>


        <p
          style={{
            margin: 0,
            color: "#666"
          }}
        >

          {remaining > 0
            ? `${remaining.toLocaleString()} steps remaining`
            : "Daily step goal completed 🎉"}

        </p>

      </div>


      {/* ====================================================
          INPUT CARD
      ==================================================== */}

      <div
        style={{
          padding: "24px",
          borderRadius: "16px",
          border: "1px solid #e5e7eb",
          marginBottom: "20px"
        }}
      >

        <h2
          style={{
            marginTop: 0
          }}
        >
          Update Today's Steps
        </h2>


        {/* STEPS INPUT */}

        <div
          style={{
            marginBottom: "16px"
          }}
        >

          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600"
            }}
          >
            Steps
          </label>

          <input
            type="number"
            min="0"
            value={steps}
            onChange={(e) =>
              setSteps(e.target.value)
            }
            placeholder="Enter today's steps"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border:
                "1px solid #d1d5db",
              boxSizing: "border-box",
              fontSize: "16px"
            }}
          />

        </div>


        {/* GOAL INPUT */}

        <div
          style={{
            marginBottom: "16px"
          }}
        >

          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600"
            }}
          >
            Daily Step Goal
          </label>

          <input
            type="number"
            min="1"
            value={goal}
            onChange={(e) =>
              setGoal(e.target.value)
            }
            placeholder="8000"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border:
                "1px solid #d1d5db",
              boxSizing: "border-box",
              fontSize: "16px"
            }}
          />

        </div>


        {/* BUTTONS */}

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap"
          }}
        >

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            style={{
              padding:
                "12px 20px",
              border: "none",
              borderRadius: "10px",
              cursor:
                saving
                  ? "not-allowed"
                  : "pointer",
              fontWeight: "600"
            }}
          >

            {saving
              ? "Saving..."
              : todayRecord
                ? "Update Steps"
                : "Save Steps"}

          </button>


          {todayRecord && (

            <button
              type="button"
              onClick={handleDelete}
              style={{
                padding:
                  "12px 20px",
                border:
                  "1px solid #d1d5db",
                borderRadius:
                  "10px",
                cursor: "pointer",
                fontWeight: "600"
              }}
            >
              Delete
            </button>

          )}

        </div>


        {/* MESSAGE */}

        {message && (

          <p
            style={{
              marginTop: "16px",
              marginBottom: 0
            }}
          >
            {message}
          </p>

        )}


        {error && (

          <p
            style={{
              marginTop: "16px",
              marginBottom: 0
            }}
          >
            {error}
          </p>

        )}

      </div>


      {/* ====================================================
          HISTORY
      ==================================================== */}

      <div
        style={{
          padding: "24px",
          borderRadius: "16px",
          border: "1px solid #e5e7eb"
        }}
      >

        <h2
          style={{
            marginTop: 0
          }}
        >
          Step History
        </h2>


        {history.length === 0 ? (

          <p
            style={{
              color: "#666"
            }}
          >
            No step records available yet.
          </p>

        ) : (

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}
          >

            {history.map((item) => {

              const itemSteps =
                Number(
                  item?.steps || 0
                )

              const itemGoal =
                Number(
                  item?.goal || 8000
                )

              const itemProgress =
                itemGoal > 0
                  ? Math.min(
                      (itemSteps /
                        itemGoal) *
                        100,
                      100
                    )
                  : 0


              return (

                <div
                  key={item._id}
                  style={{
                    padding:
                      "16px",
                    borderRadius:
                      "12px",
                    border:
                      "1px solid #e5e7eb"
                  }}
                >

                  <div
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      gap: "12px",
                      flexWrap:
                        "wrap",
                      marginBottom:
                        "8px"
                    }}
                  >

                    <strong>
                      {formatDate(
                        item.date
                      )}
                    </strong>

                    <span>
                      {itemSteps.toLocaleString()}
                      {" / "}
                      {itemGoal.toLocaleString()}
                      {" steps"}
                    </span>

                  </div>


                  <div
                    style={{
                      width: "100%",
                      height: "8px",
                      background:
                        "#e5e7eb",
                      borderRadius:
                        "20px",
                      overflow:
                        "hidden"
                    }}
                  >

                    <div
                      style={{
                        width:
                          `${itemProgress}%`,
                        height: "100%",
                        background:
                          "#111827",
                        borderRadius:
                          "20px"
                      }}
                    />

                  </div>


                  <div
                    style={{
                      marginTop:
                        "6px",
                      fontSize:
                        "14px",
                      color:
                        "#666"
                    }}
                  >
                    {Math.round(
                      itemProgress
                    )}
                    % of goal
                  </div>

                </div>

              )

            })}

          </div>

        )}

      </div>

    </div>
  )
}


export default DailySteps