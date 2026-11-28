import { useEffect, useState } from "react"

import {
  addNutrition,
  getNutrition,
  deleteNutrition
} from "../api/nutritionApi"

import {
  addMealStats
} from "../utils/dailyStorage"

import {
  Apple,
  Flame,
  Beef,
  Wheat,
  Droplets,
  Trash2,
  PlusCircle,
  Pencil,
  Sparkles
} from "lucide-react"

function NutritionTracker() {

  const [formData, setFormData] =
    useState({

      mealName: "",

      calories: "",

      protein: "",

      carbs: "",

      fats: "",

      category: "Lunch"
    })

  const [nutrition, setNutrition] =
    useState([])

  const [editingId, setEditingId] =
    useState(null)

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
  // USER SPECIFIC KEY
  // =========================
  const mealKey =
    currentUser?.email

      ? `mealLogs_${currentUser.email}`

      : "mealLogs_guest"

  // =========================
  // FETCH
  // =========================
  const fetchNutrition =
    async () => {

      try {

        // FIX 1: response variable
        const response =
          await getNutrition()

        // TODAY DATE
        const today =
          new Date()
          .toLocaleDateString()

        // FIX 1 + FIX 4: API format + date fix
        const updatedData = (
          response?.nutrition ||

          response ||

          []
        ).map(
          (meal) => ({

            ...meal,

            // FIX 4: proper date parsing
            date:
              meal.date

                ? new Date(
                    meal.date
                  ).toLocaleDateString()

                : today,

            calories:
              parseInt(
                meal.calories || 0
              ),

            protein:
              parseInt(
                meal.protein || 0
              ),

            carbs:
              parseInt(
                meal.carbs || 0
              ),

            fats:
              parseInt(
                meal.fats || 0
              )
          })
        )

        setNutrition(
          updatedData
        )

        // =========================
        // SAVE USER DATA
        // =========================
        localStorage.setItem(

          mealKey,

          JSON.stringify(
            updatedData
          )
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

  // =========================
  // LOAD
  // =========================
  useEffect(() => {

    fetchNutrition()

  }, [])

  // =========================
  // INPUT
  // =========================
  const handleChange = (
    e
  ) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value
    })
  }

  // =========================
  // HEALTH SCORE
  // =========================
  const calculateHealthScore =
    (
      protein,
      carbs,
      fats
    ) => {

      let score = 50

      if (
        Number(protein) >= 25
      ) {

        score += 25
      }

      if (
        Number(carbs) <= 80
      ) {

        score += 15
      }

      if (
        Number(fats) <= 25
      ) {

        score += 10
      }

      return Math.min(
        score,
        100
      )
    }

  // =========================
  // PROTEIN QUALITY
  // =========================
  const getProteinQuality =
    (protein) => {

      if (
        protein >= 40
      ) {

        return "Excellent"
      }

      if (
        protein >= 25
      ) {

        return "Good"
      }

      return "Low"
    }

  // =========================
  // ADD / UPDATE
  // =========================
  const handleSubmit =
    async (e) => {

      e.preventDefault()

      try {

        // =========================
        // EDIT MODE
        // =========================
        if (editingId) {

          const updatedMeals =
            nutrition.map(
              (item) => {

                if (
                  item._id ===
                  editingId
                ) {

                  return {

                    ...item,

                    ...formData,

                    calories:
                      parseInt(
                        formData.calories || 0
                      ),

                    protein:
                      parseInt(
                        formData.protein || 0
                      ),

                    carbs:
                      parseInt(
                        formData.carbs || 0
                      ),

                    fats:
                      parseInt(
                        formData.fats || 0
                      )
                  }
                }

                return item
              }
            )

          setNutrition(
            updatedMeals
          )

          // =========================
          // SAVE USER DATA
          // =========================
          localStorage.setItem(

            mealKey,

            JSON.stringify(
              updatedMeals
            )
          )

          window.dispatchEvent(
            new Event("storage")
          )

          setEditingId(null)
        }

        // =========================
        // ADD MODE
        // =========================
        else {

          const mealData = {

            ...formData,

            calories:
              parseInt(
                formData.calories || 0
              ),

            protein:
              parseInt(
                formData.protein || 0
              ),

            carbs:
              parseInt(
                formData.carbs || 0
              ),

            fats:
              parseInt(
                formData.fats || 0
              ),

            date:
              new Date()
              .toLocaleDateString()
          }

          const response =
            await addNutrition(
              mealData
            )

          const newMeal = {

            _id:
              response?._id ||

              response?.nutrition?._id ||

              Date.now(),

            ...mealData
          }

          // FIX 3: old meals stay, new meal parsed
          const updatedMeals = [

            ...nutrition,

            {
              ...newMeal,

              calories:
                parseInt(
                  newMeal.calories || 0
                ),

              protein:
                parseInt(
                  newMeal.protein || 0
                ),

              carbs:
                parseInt(
                  newMeal.carbs || 0
                ),

              fats:
                parseInt(
                  newMeal.fats || 0
                )
            }
          ]

          setNutrition(
            updatedMeals
          )

          // =========================
          // SAVE USER DATA
          // =========================
          localStorage.setItem(

            mealKey,

            JSON.stringify(
              updatedMeals
            )
          )

          // DAILY STORAGE
          addMealStats({

            calories:
              mealData.calories,

            protein:
              mealData.protein,

            carbs:
              mealData.carbs,

            fats:
              mealData.fats
          })

          // LIVE UPDATE
          window.dispatchEvent(
            new Event("storage")
          )
        }

        // =========================
        // RESET FORM
        // =========================
        setFormData({

          mealName: "",

          calories: "",

          protein: "",

          carbs: "",

          fats: "",

          category: "Lunch"
        })

      }

      catch (error) {

        console.log(error)
      }
    }

  // =========================
  // DELETE
  // =========================
  const handleDelete =
    async (id) => {

      try {

        await deleteNutrition(
          id
        )

        const updatedMeals =
          nutrition.filter(
            (item) =>
              item._id !== id
          )

        setNutrition(
          updatedMeals
        )

        // =========================
        // SAVE USER DATA
        // =========================
        localStorage.setItem(

          mealKey,

          JSON.stringify(
            updatedMeals
          )
        )

        window.dispatchEvent(
          new Event("storage")
        )
      }

      catch (error) {

        console.log(error)
      }
    }

  // =========================
  // EDIT
  // =========================
  const handleEdit = (
    meal
  ) => {

    setEditingId(
      meal._id
    )

    setFormData({

      mealName:
        meal.mealName,

      calories:
        meal.calories,

      protein:
        meal.protein,

      carbs:
        meal.carbs,

      fats:
        meal.fats,

      category:
        meal.category ||
        "Lunch"
    })

    window.scrollTo({

      top: 0,

      behavior: "smooth"
    })
  }

  // =========================
  // TODAY FILTER
  // =========================
  const today =
    new Date()
    .toLocaleDateString()

  const todayMeals =
    nutrition.filter(
      (meal) =>

        meal.date === today
    )

  // =========================
  // TOTALS — FIX 2: parseInt everywhere
  // =========================
  const totalCalories =
    todayMeals.reduce(
      (acc, item) =>
        acc +
        parseInt(
          item.calories || 0
        ),
      0
    )

  const totalProtein =
    todayMeals.reduce(
      (acc, item) =>
        acc +
        parseInt(
          item.protein || 0
        ),
      0
    )

  const totalCarbs =
    todayMeals.reduce(
      (acc, item) =>
        acc +
        parseInt(
          item.carbs || 0
        ),
      0
    )

  const totalFats =
    todayMeals.reduce(
      (acc, item) =>
        acc +
        parseInt(
          item.fats || 0
        ),
      0
    )

  // =========================
  // AI SCORE
  // =========================
  const averageHealthScore =
    todayMeals.length > 0

      ? Math.round(

          todayMeals.reduce(
            (acc, item) =>

              acc +
              calculateHealthScore(

                item.protein,

                item.carbs,

                item.fats
              ),

            0
          ) /
            todayMeals.length
        )

      : 0

  return (

    <div className="text-white">

      {/* HEADER */}
      <div className="flex items-center gap-4 mb-10">

        <div className="bg-green-500/10 p-4 rounded-2xl">

          <Apple
            size={35}
            className="text-green-400"
          />

        </div>

        <div>

          <h1 className="text-4xl font-bold text-green-400">

            Nutrition Tracker

          </h1>

          <p className="text-zinc-400 mt-1">

            Smart AI nutrition
            tracking and meal analysis

          </p>

        </div>

      </div>

      {/* LIVE STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mb-10">

        {/* CALORIES */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-lg">

          <Flame
            size={36}
            className="text-orange-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-bold text-green-400">

            {totalCalories}

          </h2>

          <p className="text-zinc-400 mt-2">

            Calories

          </p>

        </div>

        {/* PROTEIN */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-lg">

          <Beef
            size={36}
            className="text-red-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-bold text-green-400">

            {totalProtein}g

          </h2>

          <p className="text-zinc-400 mt-2">

            Protein

          </p>

        </div>

        {/* CARBS */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-lg">

          <Wheat
            size={36}
            className="text-yellow-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-bold text-green-400">

            {totalCarbs}g

          </h2>

          <p className="text-zinc-400 mt-2">

            Carbs

          </p>

        </div>

        {/* FATS */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-lg">

          <Droplets
            size={36}
            className="text-cyan-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-bold text-green-400">

            {totalFats}g

          </h2>

          <p className="text-zinc-400 mt-2">

            Fats

          </p>

        </div>

        {/* HEALTH SCORE */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-lg">

          <Sparkles
            size={36}
            className="text-pink-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-bold text-green-400">

            {averageHealthScore}%

          </h2>

          <p className="text-zinc-400 mt-2">

            Health Score

          </p>

        </div>

      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900/90 border border-green-500/20 rounded-3xl p-8 shadow-2xl backdrop-blur-lg space-y-6"
      >

        {/* MEAL NAME */}
        <div>

          <label className="text-zinc-300 block mb-2 text-lg">

            Meal Name

          </label>

          <input
            type="text"
            name="mealName"
            placeholder="Chicken Rice"
            value={
              formData.mealName
            }
            onChange={handleChange}
            className="w-full p-4 rounded-2xl bg-black border border-zinc-700 focus:border-green-400 outline-none text-lg transition"
            required
          />

        </div>

        {/* CATEGORY */}
        <div>

          <label className="text-zinc-300 block mb-2 text-lg">

            Meal Category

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
              Breakfast
            </option>

            <option>
              Lunch
            </option>

            <option>
              Dinner
            </option>

            <option>
              Snack
            </option>

          </select>

        </div>

        {/* MACROS */}
        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="text-zinc-300 block mb-2 text-lg">

              Calories

            </label>

            <input
              type="number"
              name="calories"
              placeholder="450"
              value={
                formData.calories
              }
              onChange={handleChange}
              className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              required
            />

          </div>

          <div>

            <label className="text-zinc-300 block mb-2 text-lg">

              Protein (g)

            </label>

            <input
              type="number"
              name="protein"
              placeholder="35"
              value={
                formData.protein
              }
              onChange={handleChange}
              className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              required
            />

          </div>

          <div>

            <label className="text-zinc-300 block mb-2 text-lg">

              Carbs (g)

            </label>

            <input
              type="number"
              name="carbs"
              placeholder="50"
              value={
                formData.carbs
              }
              onChange={handleChange}
              className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              required
            />

          </div>

          <div>

            <label className="text-zinc-300 block mb-2 text-lg">

              Fats (g)

            </label>

            <input
              type="number"
              name="fats"
              placeholder="15"
              value={
                formData.fats
              }
              onChange={handleChange}
              className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              required
            />

          </div>

        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className={`w-full py-4 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition ${
            editingId
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >

          {editingId ? (

            <>

              <Pencil size={24} />

              Update Meal

            </>

          ) : (

            <>

              <PlusCircle size={24} />

              Add Meal

            </>

          )}

        </button>

      </form>

      {/* MEAL HISTORY */}
      <div className="mt-12">

        <h2 className="text-3xl font-bold text-green-400 mb-8">

          Today Meal History

        </h2>

        {todayMeals.length === 0 ? (

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center text-zinc-500 text-xl">

            No meals added today.

          </div>

        ) : (

          <div className="space-y-6">

            {todayMeals.map(
              (meal) => {

                const healthScore =
                  calculateHealthScore(

                    meal.protein,

                    meal.carbs,

                    meal.fats
                  )

                const proteinQuality =
                  getProteinQuality(
                    Number(
                      meal.protein
                    )
                  )

                return (

                  <div
                    key={meal._id}
                    className="bg-zinc-900/90 border border-green-500/20 rounded-3xl p-6 shadow-xl"
                  >

                    <div className="flex flex-col xl:flex-row justify-between gap-6">

                      {/* LEFT */}
                      <div className="flex-1">

                        <div className="flex flex-wrap items-center gap-4 mb-5">

                          <h2 className="text-3xl font-bold text-green-400">

                            {
                              meal.mealName
                            }

                          </h2>

                          <span className="bg-green-500/10 text-green-400 px-4 py-2 rounded-xl text-sm">

                            {
                              meal.category ||
                              "Lunch"
                            }

                          </span>

                        </div>

                        {/* MACROS */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-zinc-300 mb-5">

                          <p>
                            🔥 {
                              meal.calories
                            } cal
                          </p>

                          <p>
                            🍗 {
                              meal.protein
                            }g protein
                          </p>

                          <p>
                            🌾 {
                              meal.carbs
                            }g carbs
                          </p>

                          <p>
                            💧 {
                              meal.fats
                            }g fats
                          </p>

                        </div>

                        {/* AI ANALYSIS */}
                        <div className="flex flex-wrap gap-4">

                          <div className="bg-black border border-zinc-800 px-4 py-3 rounded-2xl">

                            <span className="text-zinc-400">

                              Health Score:
                            </span>

                            <span className="text-green-400 font-bold ml-2">

                              {
                                healthScore
                              }
                              %

                            </span>

                          </div>

                          <div className="bg-black border border-zinc-800 px-4 py-3 rounded-2xl">

                            <span className="text-zinc-400">

                              Protein Quality:
                            </span>

                            <span className="text-cyan-400 font-bold ml-2">

                              {
                                proteinQuality
                              }

                            </span>

                          </div>

                        </div>

                      </div>

                      {/* ACTIONS */}
                      <div className="flex gap-4">

                        <button
                          onClick={() =>
                            handleEdit(
                              meal
                            )
                          }
                          className="bg-yellow-500 hover:bg-yellow-600 px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 transition"
                        >

                          <Pencil size={20} />

                          Edit

                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              meal._id
                            )
                          }
                          className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 transition"
                        >

                          <Trash2 size={20} />

                          Delete

                        </button>

                      </div>

                    </div>

                  </div>
                )
              }
            )}

          </div>

        )}

      </div>

    </div>
  )
}

export default NutritionTracker
