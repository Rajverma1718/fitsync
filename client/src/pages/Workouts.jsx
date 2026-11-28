import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"
import WorkoutLogger from "../components/WorkoutLogger"
import WorkoutPlans from "../components/WorkoutPlans"
import ExerciseLibrary from "../components/ExerciseLibrary"

import {
  Dumbbell,
  Flame,
  Trophy,
  Activity
} from "lucide-react"

function Workouts() {
  const [stats, setStats] = useState({
    streak: 0,
    sessions: 0,
    calories: 0
  })

  useEffect(() => {
    const updateStats = () => {
      let currentUser = null

      try {
        currentUser = JSON.parse(
          localStorage.getItem("user") || "null"
        )
      } catch {
        currentUser = null
      }

      // WorkoutLogger saves workouts under this user-specific key.
      const workoutKey = currentUser?.email
        ? `workouts_${currentUser.email}`
        : "workouts_guest"

      let workouts = null

      try {
        const savedWorkouts = localStorage.getItem(workoutKey)

        if (savedWorkouts !== null) {
          const parsedWorkouts = JSON.parse(savedWorkouts)

          if (Array.isArray(parsedWorkouts)) {
            workouts = parsedWorkouts
          }
        }
      } catch (error) {
        console.error("Could not read saved workouts:", error)
      }

      if (workouts !== null) {
        const workoutDays = new Set()

        workouts.forEach((workout) => {
          const dateValue = workout.createdAt || workout.date
          if (!dateValue) return

          const date = new Date(dateValue)

          if (!Number.isNaN(date.getTime())) {
            workoutDays.add(date.toISOString().slice(0, 10))
          }
        })

        setStats({
          streak: workoutDays.size,
          sessions: workouts.length,
          calories: workouts.reduce(
            (total, workout) =>
              total + Number(workout.caloriesBurned || 0),
            0
          )
        })

        return
      }

      // Fallback to the same user-specific counter keys used by WorkoutLogger.
      setStats({
        streak:
          Number(
            localStorage.getItem(`${workoutKey}_workoutStreak`)
          ) || 0,
        sessions:
          Number(
            localStorage.getItem(`${workoutKey}_totalSessions`)
          ) || 0,
        calories:
          Number(
            localStorage.getItem(`${workoutKey}_totalCalories`)
          ) || 0
      })
    }

    updateStats()

    const interval = window.setInterval(updateStats, 500)
    window.addEventListener("storage", updateStats)

    return () => {
      window.clearInterval(interval)
      window.removeEventListener("storage", updateStats)
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-400/5 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <div className="pt-32 pb-16 text-center px-6">
        <div className="flex justify-center mb-6">
          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full">
            <Dumbbell
              size={55}
              className="text-green-400"
            />
          </div>
        </div>

        <h1 className="text-6xl font-extrabold text-green-400 mb-6 tracking-wide">
          Workout Center
        </h1>

        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto leading-relaxed">
          Track workouts, explore exercises, follow AI workout plans and build
          your dream physique with FitSync.
        </p>
      </div>

      {/* Live Stats */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-6 mb-14">
        {/* Workout Streak */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">
          <Flame
            size={42}
            className="text-orange-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">
            {stats.streak}
          </h2>

          <p className="text-zinc-400 mt-2 text-lg">
            Workout Streak
          </p>
        </div>

        {/* Total Sessions */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">
          <Trophy
            size={42}
            className="text-yellow-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">
            {stats.sessions}
          </h2>

          <p className="text-zinc-400 mt-2 text-lg">
            Total Sessions
          </p>
        </div>

        {/* Calories Burned */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">
          <Activity
            size={42}
            className="text-cyan-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">
            {stats.calories}
          </h2>

          <p className="text-zinc-400 mt-2 text-lg">
            Calories Burned
          </p>
        </div>

        {/* Active Plans */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">
          <Dumbbell
            size={42}
            className="text-green-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">
            6
          </h2>

          <p className="text-zinc-400 mt-2 text-lg">
            Active Plans
          </p>
        </div>
      </section>

      {/* Main Sections */}
      <section className="grid lg:grid-cols-2 gap-8 px-6 pb-20">
        {/* Workout Logger and History */}
        <div className="bg-zinc-900 rounded-3xl p-6 border border-green-500/20 shadow-xl">
          <WorkoutLogger />
        </div>

        {/* Workout Plans */}
        <div className="bg-zinc-900 rounded-3xl p-6 border border-green-500/20 shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-green-500/10 p-3 rounded-2xl">
              <Trophy
                className="text-yellow-400"
                size={30}
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-400">
                Workout Plans
              </h2>

              <p className="text-zinc-400">
                AI-powered training plans
              </p>
            </div>
          </div>

          <WorkoutPlans />
        </div>

        {/* Exercise Library */}
        <div className="lg:col-span-2 bg-zinc-900 rounded-3xl p-6 border border-green-500/20 shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-green-500/10 p-3 rounded-2xl">
              <Activity
                className="text-cyan-400"
                size={30}
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-400">
                Exercise Library
              </h2>

              <p className="text-zinc-400">
                Discover exercises and techniques
              </p>
            </div>
          </div>

          <ExerciseLibrary />
        </div>
      </section>
    </div>
  )
}

export default Workouts