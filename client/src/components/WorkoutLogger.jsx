import { useEffect, useState } from "react"

import {
  addWorkout,
  getWorkouts,
  deleteWorkout
} from "../api/workoutApi"

import {
  addWorkoutStats
} from "../utils/dailyStorage"

import {
  Dumbbell,
  Flame,
  Clock3,
  Trash2,
  PlusCircle,
  Pencil,
  CalendarDays
} from "lucide-react"

function WorkoutLogger() {

  const [formData, setFormData] =
    useState({

      workoutName: "",

      duration: "",

      caloriesBurned: "",

      intensity: "Medium",

      category: "Strength"
    })

  const [workouts, setWorkouts] =
    useState([])

  const [editingId, setEditingId] =
    useState(null)
    // CURRENT USER
const currentUser =
  JSON.parse(
    localStorage.getItem(
      "user"
    )
  )

// USER UNIQUE KEY
const workoutKey =
  currentUser?.email

    ? `workouts_${currentUser.email}`

    : "workouts_guest"

  // AUTO CALORIES
  const calculateCalories = (
    mins,
    intensity
  ) => {

    let multiplier = 8

    if (
      intensity === "Low"
    ) {

      multiplier = 5
    }

    else if (
      intensity === "High"
    ) {

      multiplier = 12
    }

    return Math.round(
      Number(mins || 0) *
        multiplier
    )
  }

  // FETCH WORKOUTS
  const fetchWorkouts = async () => {

    try {

     const response =
  await getWorkouts()

const workoutData =
  (
    response?.workouts || []
  ).map(
          (item) => ({

            ...item,

            date:
              item.date ||
              new Date(
                item.createdAt
              ).toLocaleDateString()
          })
        )

      setWorkouts(workoutData)
      // SAVE USER SPECIFIC WORKOUTS
localStorage.setItem(

  workoutKey,

  JSON.stringify(
    workoutData
  )
)

      // TOTAL SESSIONS
      const totalSessions =
        workoutData.length

      localStorage.setItem(
  `${workoutKey}_totalSessions`,
        totalSessions
      )

      // TOTAL CALORIES
      const totalCalories =
        workoutData.reduce(
          (acc, item) =>
            acc +
            Number(
              item.caloriesBurned || 0
            ),
          0
        )

      localStorage.setItem(
  `${workoutKey}_totalCalories`,
        totalCalories
      )

      // UNIQUE DAYS
      const uniqueDays =
        new Set(

          workoutData.map(
            (item) => {

              const workoutDate =
                new Date(
                  item.createdAt ||
                    item.date
                )

              return workoutDate
                .toISOString()
                .split("T")[0]
            }
          )
        )

      localStorage.setItem(
  `${workoutKey}_workoutStreak`,
        uniqueDays.size
      )

      // LIVE UPDATE
      window.dispatchEvent(
        new Event("storage")
      )

    }

    catch (error) {

      console.log(error)
    }
  }

  useEffect(() => {

    fetchWorkouts()

  }, [])

  // HANDLE INPUT
  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target

    const updatedData = {

      ...formData,

      [name]: value
    }

    // AUTO CALORIES
    const duration =
      name === "duration"
        ? value
        : updatedData.duration

    const intensity =
      name === "intensity"
        ? value
        : updatedData.intensity

    updatedData.caloriesBurned =
      calculateCalories(
        duration,
        intensity
      )

    setFormData(updatedData)
  }

  // ADD / UPDATE WORKOUT
  const handleSubmit = async (
    e
  ) => {

    e.preventDefault()

    try {

      // EDIT MODE
      if (editingId) {

        const updatedWorkouts =
          workouts.map(
            (item) => {

              if (
                item._id ===
                editingId
              ) {

                return {

                  ...item,

                  ...formData
                }
              }

              return item
            }
          )

        setWorkouts(
          updatedWorkouts
        )

        localStorage.setItem(

         `${workoutKey}_editedWorkouts`,

          JSON.stringify(
            updatedWorkouts
          )
        )

        setEditingId(null)
      }

      // ADD MODE
      else {

        const workoutData = {

          ...formData,

          date:
            new Date()
            .toLocaleDateString()
        }

        const response =
  await addWorkout(
    workoutData
  )

console.log(
  "Workout Added:",
  response
)

        // DAILY STORAGE UPDATE
        addWorkoutStats(
          Number(
            formData.caloriesBurned
          )
        )
      }

      setFormData({

        workoutName: "",

        duration: "",

        caloriesBurned: "",

        intensity: "Medium",

        category: "Strength"
      })

      fetchWorkouts()

    }

    catch (error) {

      console.log(error)
    }
  }

  // DELETE WORKOUT
  const handleDelete = async (
    id
  ) => {

    try {

const response =
  await deleteWorkout(id)

console.log(
  "Deleted:",
  response
)

fetchWorkouts()

    }

    catch (error) {

      console.log(error)
    }
  }

  // EDIT WORKOUT
  const handleEdit = (
    workout
  ) => {

    setEditingId(
      workout._id
    )

    setFormData({

      workoutName:
        workout.workoutName,

      duration:
        workout.duration,

      caloriesBurned:
        workout.caloriesBurned,

      intensity:
        workout.intensity ||
        "Medium",

      category:
        workout.category ||
        "Strength"
    })

    window.scrollTo({

      top: 0,

      behavior: "smooth"
    })
  }

  return (

    <div className="text-white">

      {/* HEADER */}
      <div className="flex items-center gap-4 mb-8">

        <div className="bg-green-500/10 p-4 rounded-2xl">

          <Dumbbell
            size={32}
            className="text-green-400"
          />

        </div>

        <div>

          <h1 className="text-3xl font-bold text-green-400">

            Workout Logger

          </h1>

          <p className="text-zinc-400">

            Save, edit and track
            workouts professionally

          </p>

        </div>

      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 border border-green-500/10 rounded-3xl p-6 shadow-lg space-y-5"
      >

        {/* WORKOUT NAME */}
        <div>

          <label className="text-zinc-300 block mb-2">

            Workout Name

          </label>

          <input
            type="text"
            name="workoutName"
            placeholder="Chest Workout"
            value={
              formData.workoutName
            }
            onChange={handleChange}
            className="w-full p-4 rounded-2xl bg-black border border-zinc-700 focus:border-green-400 outline-none transition"
            required
          />

        </div>

        {/* CATEGORY */}
        <div>

          <label className="text-zinc-300 block mb-2">

            Workout Category

          </label>

          <select
            name="category"
            value={
              formData.category
            }
            onChange={handleChange}
            className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
          >

            <option>
              Strength
            </option>

            <option>
              Cardio
            </option>

            <option>
              HIIT
            </option>

            <option>
              Mobility
            </option>

          </select>

        </div>

        {/* DURATION */}
        <div>

          <label className="text-zinc-300 block mb-2">

            Duration (Minutes)

          </label>

          <div className="relative">

            <Clock3
              size={20}
              className="absolute left-4 top-4 text-green-400"
            />

            <input
              type="number"
              name="duration"
              placeholder="45"
              value={formData.duration}
              onChange={handleChange}
              className="w-full pl-12 p-4 rounded-2xl bg-black border border-zinc-700 focus:border-green-400 outline-none transition"
              required
            />

          </div>

        </div>

        {/* INTENSITY */}
        <div>

          <label className="text-zinc-300 block mb-2">

            Workout Intensity

          </label>

          <select
            name="intensity"
            value={
              formData.intensity
            }
            onChange={handleChange}
            className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
          >

            <option>
              Low
            </option>

            <option>
              Medium
            </option>

            <option>
              High
            </option>

          </select>

        </div>

        {/* CALORIES */}
        <div>

          <label className="text-zinc-300 block mb-2">

            Estimated Calories

          </label>

          <div className="relative">

            <Flame
              size={20}
              className="absolute left-4 top-4 text-orange-400"
            />

            <input
              type="number"
              name="caloriesBurned"
              value={
                formData.caloriesBurned
              }
              readOnly
              className="w-full pl-12 p-4 rounded-2xl bg-black border border-zinc-700 outline-none text-orange-400"
            />

          </div>

        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition duration-200 ${
            editingId
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >

          {editingId ? (

            <>

              <Pencil size={24} />

              Update Workout

            </>

          ) : (

            <>

              <PlusCircle size={24} />

              Add Workout

            </>

          )}

        </button>

      </form>

      {/* WORKOUT LIST */}
      <div className="mt-10">

        <h2 className="text-2xl font-bold text-green-400 mb-6">

          Workout History

        </h2>

        {workouts.length === 0 ? (

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center text-zinc-500">

            No workouts added yet.

          </div>

        ) : (

          <div className="space-y-5 max-h-[600px] overflow-y-auto pr-2">

            {workouts.map(
              (workout) => (

                <div
                  key={workout._id}
                  className="bg-zinc-900 border border-green-500/10 rounded-3xl p-5 flex flex-col lg:flex-row justify-between lg:items-center gap-5 shadow-lg"
                >

                  {/* LEFT */}
                  <div>

                    <h2 className="text-2xl font-bold text-green-400 mb-3">

                      {
                        workout.workoutName
                      }

                    </h2>

                    <div className="flex flex-wrap gap-5 text-zinc-300 mb-3">

                      <p className="flex items-center gap-2">

                        <Clock3
                          size={18}
                          className="text-green-400"
                        />

                        {
                          workout.duration
                        }
                        mins

                      </p>

                      <p className="flex items-center gap-2">

                        <Flame
                          size={18}
                          className="text-orange-400"
                        />

                        {
                          workout.caloriesBurned
                        }
                        calories

                      </p>

                    </div>

                    {/* DATE */}
                    <p className="flex items-center gap-2 text-zinc-500 text-sm mb-4">

                      <CalendarDays
                        size={16}
                      />

                      {
                        workout.date
                      }

                    </p>

                    <div className="flex gap-3 flex-wrap">

                      <span className="bg-green-500/10 text-green-400 px-4 py-2 rounded-xl text-sm">

                        {
                          workout.category ||
                          "Strength"
                        }

                      </span>

                      <span className="bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-xl text-sm">

                        {
                          workout.intensity ||
                          "Medium"
                        }
                        {" "}
                        Intensity

                      </span>

                    </div>

                  </div>

                  {/* ACTIONS */}
                  <div className="flex gap-4">

                    {/* EDIT */}
                    <button
                      onClick={() =>
                        handleEdit(
                          workout
                        )
                      }
                      className="bg-yellow-500 hover:bg-yellow-600 px-5 py-3 rounded-2xl font-semibold flex items-center gap-2 transition duration-200"
                    >

                      <Pencil size={18} />

                      Edit

                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() =>
                        handleDelete(
                          workout._id
                        )
                      }
                      className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-2xl font-semibold flex items-center gap-2 transition duration-200"
                    >

                      <Trash2 size={18} />

                      Delete

                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>
  )
}

export default WorkoutLogger