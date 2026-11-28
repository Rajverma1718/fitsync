import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import NutritionTracker from "../components/NutritionTracker"

import {
  Apple,
  Flame,
  Beef,
  Wheat,
  Salad,
  Droplets
} from "lucide-react"

function Nutrition() {

  const [stats, setStats] = useState({

    calories: 0,

    protein: 0,

    carbs: 0,

    fats: 0,

    meals: 0
  })

  // DAILY GOALS
  const goals = {

    calories: 2500,

    protein: 140,

    carbs: 300,

    fats: 70
  }

  // LOAD NUTRITION
  useEffect(() => {

    const loadNutrition = () => {

      // =========================
      // CURRENT USER
      // =========================
      const currentUser =
        JSON.parse(
          localStorage.getItem(
            "user"
          )
        )

      // =========================
      // USER SPECIFIC MEAL KEY
      // =========================
      const mealKey =
        currentUser?.email

          ? `mealLogs_${currentUser.email}`

          : "mealLogs_guest"

      // =========================
      // LOAD USER MEALS
      // =========================
      const allMeals =
        JSON.parse(
          localStorage.getItem(
            mealKey
          )
        ) || []

      // TODAY DATE
      const today =
        new Date()
        .toLocaleDateString()

      // TODAY ONLY
      const meals =
        allMeals.filter(
          (meal) =>

            meal &&
            meal.mealName &&
            meal.date === today
        )

      const totalCalories =
        meals.reduce(
          (acc, item) =>
            acc +
            Number(
              item.calories || 0
            ),
          0
        )

      const totalProtein =
        meals.reduce(
          (acc, item) =>
            acc +
            Number(
              item.protein || 0
            ),
          0
        )

      const totalCarbs =
        meals.reduce(
          (acc, item) =>
            acc +
            Number(
              item.carbs || 0
            ),
          0
        )

      const totalFats =
        meals.reduce(
          (acc, item) =>
            acc +
            Number(
              item.fats || 0
            ),
          0
        )

      setStats({

        calories:
          totalCalories,

        protein:
          totalProtein,

        carbs:
          totalCarbs,

        fats:
          totalFats,

        meals:
          meals.length
      })
    }

    // INITIAL LOAD
    loadNutrition()

    // LIVE UPDATE
    window.addEventListener(
      "storage",
      loadNutrition
    )

    return () => {

      window.removeEventListener(
        "storage",
        loadNutrition
      )
    }

  }, [])

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HEADER */}
      <div className="pt-32 pb-16 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full shadow-[0_0_40px_rgba(34,197,94,0.25)]">

            <Apple
              size={55}
              className="text-green-400"
            />

          </div>

        </div>

        <h1 className="text-6xl font-extrabold text-green-400 mb-6 tracking-wide">

          Nutrition Center

        </h1>

        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto leading-relaxed">

          Track meals, calories,
          protein, carbs and healthy
          nutrition goals daily.

        </p>

      </div>

      {/* DAILY GOALS */}
      <section className="px-6 mb-10">

        <div className="bg-zinc-900 border border-green-500/30 rounded-3xl p-8">

          <h2 className="text-4xl font-bold text-green-400 mb-8 text-center">

            Daily Nutrition Goals

          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            {/* CALORIES */}
            <div className="bg-black border border-zinc-800 rounded-3xl p-6">

              <div className="flex items-center gap-3 mb-4">

                <Flame
                  size={32}
                  className="text-orange-400"
                />

                <h3 className="text-2xl font-bold">

                  Calories

                </h3>

              </div>

              <div className="flex justify-between text-lg mb-3">

                <span>
                  {stats.calories}
                </span>

                <span className="text-zinc-500">

                  / {goals.calories}

                </span>

              </div>

              <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden">

                <div
                  className="h-full bg-orange-400 transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      (stats.calories / goals.calories) * 100,
                      100
                    )}%`
                  }}
                ></div>

              </div>

            </div>

            {/* PROTEIN */}
            <div className="bg-black border border-zinc-800 rounded-3xl p-6">

              <div className="flex items-center gap-3 mb-4">

                <Beef
                  size={32}
                  className="text-red-400"
                />

                <h3 className="text-2xl font-bold">

                  Protein

                </h3>

              </div>

              <div className="flex justify-between text-lg mb-3">

                <span>
                  {stats.protein}g
                </span>

                <span className="text-zinc-500">

                  / {goals.protein}g

                </span>

              </div>

              <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden">

                <div
                  className="h-full bg-red-400 transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      (stats.protein / goals.protein) * 100,
                      100
                    )}%`
                  }}
                ></div>

              </div>

            </div>

            {/* CARBS */}
            <div className="bg-black border border-zinc-800 rounded-3xl p-6">

              <div className="flex items-center gap-3 mb-4">

                <Wheat
                  size={32}
                  className="text-yellow-400"
                />

                <h3 className="text-2xl font-bold">

                  Carbs

                </h3>

              </div>

              <div className="flex justify-between text-lg mb-3">

                <span>
                  {stats.carbs}g
                </span>

                <span className="text-zinc-500">

                  / {goals.carbs}g

                </span>

              </div>

              <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden">

                <div
                  className="h-full bg-yellow-400 transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      (stats.carbs / goals.carbs) * 100,
                      100
                    )}%`
                  }}
                ></div>

              </div>

            </div>

            {/* FATS */}
            <div className="bg-black border border-zinc-800 rounded-3xl p-6">

              <div className="flex items-center gap-3 mb-4">

                <Droplets
                  size={32}
                  className="text-cyan-400"
                />

                <h3 className="text-2xl font-bold">

                  Fats

                </h3>

              </div>

              <div className="flex justify-between text-lg mb-3">

                <span>
                  {stats.fats}g
                </span>

                <span className="text-zinc-500">

                  / {goals.fats}g

                </span>

              </div>

              <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden">

                <div
                  className="h-full bg-cyan-400 transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      (stats.fats / goals.fats) * 100,
                      100
                    )}%`
                  }}
                ></div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* STATS */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 px-6 mb-14">

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">

          <Flame size={42} className="text-orange-400 mx-auto mb-4" />

          <h2 className="text-5xl font-bold text-green-400">
            {stats.calories}
          </h2>

          <p className="text-zinc-400 mt-2 text-lg">
            Daily Calories
          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">

          <Beef size={42} className="text-red-400 mx-auto mb-4" />

          <h2 className="text-5xl font-bold text-green-400">
            {stats.protein}g
          </h2>

          <p className="text-zinc-400 mt-2 text-lg">
            Protein Intake
          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">

          <Wheat size={42} className="text-yellow-400 mx-auto mb-4" />

          <h2 className="text-5xl font-bold text-green-400">
            {stats.carbs}g
          </h2>

          <p className="text-zinc-400 mt-2 text-lg">
            Carbs Intake
          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">

          <Droplets size={42} className="text-cyan-400 mx-auto mb-4" />

          <h2 className="text-5xl font-bold text-green-400">
            {stats.fats}g
          </h2>

          <p className="text-zinc-400 mt-2 text-lg">
            Fat Intake
          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">

          <Salad size={42} className="text-green-400 mx-auto mb-4" />

          <h2 className="text-5xl font-bold text-green-400">
            {stats.meals}
          </h2>

          <p className="text-zinc-400 mt-2 text-lg">
            Healthy Meals
          </p>

        </div>

      </section>

      {/* NUTRITION TRACKER */}
      <section className="px-6 pb-20">

        <div className="bg-zinc-900/90 backdrop-blur-lg rounded-3xl p-6 border border-green-500/30 shadow-2xl">

          <NutritionTracker />

        </div>

      </section>

    </div>
  )
}

export default Nutrition