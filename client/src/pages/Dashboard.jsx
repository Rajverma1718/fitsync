import { useEffect, useState } from "react"

import { Link } from "react-router-dom"

import Navbar from "../components/Navbar"

import ChatBot from "../components/ChatBot"

import {
  Dumbbell,
  Flame,
  Droplets,
  Moon,
  Activity,
  Brain,
  BarChart3,
  Apple
} from "lucide-react"

import {
  getTodayData
} from "../utils/dailyStorage"

import {
  getActivityPrediction
} from "../api/mlApi"

import {
  getTodaySummary
} from "../api/dailyEntryApi"


function Dashboard() {

  const [stats, setStats] = useState({

    workouts: 0,

    calories: 0,

    water: 0,

    sleep: 0,

    progress: 0
  })


  // ============================================================
  // ML ACTIVITY PREDICTION
  // ============================================================

  const [
    activityPrediction,
    setActivityPrediction
  ] = useState(null)

  const [
    predictionLoading,
    setPredictionLoading
  ] = useState(true)

  const [
    predictionError,
    setPredictionError
  ] = useState("")


  // ============================================================
  // LOAD DASHBOARD DATA
  // ============================================================

  useEffect(() => {

    const loadData = async () => {

      // USER BASED DATA
      let todayData =
        getTodayData()

      try {
        const response = await getTodaySummary()
        if (response?.success && response?.summary) {
          todayData = { ...todayData, ...response.summary }
        }
      } catch (error) {
        // The existing local dashboard remains available if the API is offline.
      }

      let progress = 0

      if (
        Number(
          todayData.workouts || 0
        ) >= 1
      )
        progress += 25

      if (
        Number(
          todayData.water || 0
        ) >= 3
      )
        progress += 25

      if (
        Number(
          todayData.sleep || 0
        ) >= 7
      )
        progress += 25

      if (
        Number(
          todayData.calories || 0
        ) >= 300
      )
        progress += 25

      setStats({

        workouts:
          todayData.workouts || 0,

        calories:
          todayData.calories || 0,

        water:
          todayData.water || 0,

        sleep:
          todayData.sleep || 0,

        progress
      })
    }


    loadData()

    window.addEventListener(
      "storage",
      loadData
    )


    return () => {

      window.removeEventListener(
        "storage",
        loadData
      )
    }

  }, [])


  // ============================================================
  // LOAD ML ACTIVITY PREDICTION
  // ============================================================

  useEffect(() => {

    const loadActivityPrediction =
      async () => {

        try {

          setPredictionLoading(true)

          setPredictionError("")


          const data =
            await getActivityPrediction()


          if (
            data?.success &&
            data?.prediction
          ) {

            setActivityPrediction(
              data.prediction
            )

          } else {

            setPredictionError(
              data?.message ||
              "Unable to generate activity prediction."
            )
          }

        } catch (error) {

          console.error(
            "Activity prediction error:",
            error
          )

          setPredictionError(
            error?.response?.data?.message ||
            error?.message ||
            "Failed to load activity prediction."
          )

        } finally {

          setPredictionLoading(false)

        }
      }


    loadActivityPrediction()

  }, [])


  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* NAVBAR */}

      <Navbar />


      {/* BACKGROUND */}

      <div className="fixed inset-0 -z-10">

        <div className="absolute top-10 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      </div>


      {/* HEADER */}

      <div className="pt-32 pb-14 px-6 text-center relative">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full shadow-[0_0_40px_rgba(34,197,94,0.25)]">

            <Brain
              size={55}
              className="text-green-400"
            />

          </div>

        </div>


        <h1 className="text-6xl md:text-7xl font-extrabold text-green-400 mb-6">

          FitSync Dashboard

        </h1>


        <p className="text-zinc-400 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">

          Your smart AI-powered fitness
          command center for workouts,
          recovery, hydration and
          nutrition tracking.

        </p>

      </div>


      {/* TODAY STATS */}

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 px-6 mb-14">


        {/* WORKOUT */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-xl">

          <Dumbbell
            size={38}
            className="text-green-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-black text-green-400">

            {stats.workouts}

          </h2>

          <p className="text-zinc-400 mt-2">

            Workouts

          </p>

        </div>


        {/* CALORIES */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-xl">

          <Flame
            size={38}
            className="text-orange-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-black text-green-400">

            {stats.calories}

          </h2>

          <p className="text-zinc-400 mt-2">

            Calories

          </p>

        </div>


        {/* WATER */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-xl">

          <Droplets
            size={38}
            className="text-cyan-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-black text-green-400">

            {stats.water}L

          </h2>

          <p className="text-zinc-400 mt-2">

            Water

          </p>

        </div>


        {/* SLEEP */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-xl">

          <Moon
            size={38}
            className="text-purple-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-black text-green-400">

            {stats.sleep}h

          </h2>

          <p className="text-zinc-400 mt-2">

            Sleep

          </p>

        </div>


        {/* PROGRESS */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6 text-center shadow-xl">

          <Activity
            size={38}
            className="text-yellow-400 mx-auto mb-4"
          />

          <h2 className="text-4xl font-black text-green-400">

            {stats.progress}%

          </h2>

          <p className="text-zinc-400 mt-2">

            Daily Progress

          </p>

        </div>

      </section>


      {/* ========================================================
          ML ACTIVITY PREDICTION
          ======================================================== */}

      <section className="px-6 mb-14">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 shadow-2xl">

          {/* HEADER */}

          <div className="flex items-center gap-4 mb-8">

            <div className="bg-green-500/10 border border-green-500/30 p-3 rounded-2xl">

              <Activity
                size={32}
                className="text-green-400"
              />

            </div>

            <div>

              <h2 className="text-3xl font-bold text-green-400">

                ML Activity Prediction

              </h2>

              <p className="text-zinc-400 mt-1">

                AI-based prediction of your next-day activity level.

              </p>

            </div>

          </div>


          {/* LOADING */}

          {predictionLoading && (

            <div className="flex items-center gap-3 text-zinc-400">

              <div className="w-5 h-5 border-2 border-green-400 border-t-transparent rounded-full animate-spin"></div>

              <span>

                Generating activity prediction...

              </span>

            </div>

          )}


          {/* ERROR */}

          {!predictionLoading &&
            predictionError && (

              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5">

                <p className="text-red-400 font-semibold">

                  Unable to load activity prediction.

                </p>

                <p className="text-zinc-400 text-sm mt-1">

                  {predictionError}

                </p>

              </div>

            )}


          {/* SUCCESS */}

          {!predictionLoading &&
            !predictionError &&
            activityPrediction && (

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


                {/* ACTIVITY LEVEL */}

                <div className="md:col-span-2 bg-black/40 border border-green-500/20 rounded-2xl p-6">

                  <p className="text-zinc-400 text-sm mb-3">

                    Predicted Activity Level

                  </p>

                  <div className="flex items-center gap-4">

                    <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-4">

                      <Activity
                        size={38}
                        className="text-green-400"
                      />

                    </div>

                    <div>

                      <h3 className="text-5xl font-black text-green-400">

                        {activityPrediction.activityLevel}

                      </h3>

                      <p className="text-zinc-400 mt-2">

                        Expected activity level for the next day.

                      </p>

                    </div>

                  </div>

                </div>


                {/* MODEL INFORMATION */}

                <div className="bg-black/40 border border-zinc-800 rounded-2xl p-6">

                  <p className="text-zinc-500 text-sm mb-4">

                    Model Information

                  </p>

                  <p className="text-white font-semibold text-lg">

                    Random Forest

                  </p>

                  <p className="text-zinc-400 text-sm mt-2">

                    {activityPrediction.featureCount} features used

                  </p>

                  <p className="text-zinc-500 text-sm mt-4">

                    Class Index: {activityPrediction.classIndex}

                  </p>

                </div>


                {/* PREDICTION INTERPRETATION */}

                <div className="md:col-span-3 bg-green-500/5 border border-green-500/10 rounded-2xl p-6">

                  <p className="text-zinc-400 text-sm mb-2">

                    Prediction Interpretation

                  </p>

                  <p className="text-white text-lg">

                    Your current fitness and activity data indicate a{" "}

                    <span className="text-green-400 font-bold">

                      {activityPrediction.activityLevel}

                    </span>{" "}

                    activity level for the next day.

                  </p>

                </div>


              </div>

            )}

        </div>

      </section>


      {/* PROGRESS BAR */}

      <section className="px-6 mb-14">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 shadow-2xl">

          <div className="flex justify-between mb-5">

            <h2 className="text-3xl font-bold text-green-400">

              Today's Fitness Level

            </h2>

            <span className="text-3xl font-black text-white">

              {stats.progress}%

            </span>

          </div>


          <div className="w-full h-6 bg-black rounded-full overflow-hidden">

            <div
              className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500 rounded-full transition-all duration-700"
              style={{
                width: `${stats.progress}%`
              }}
            ></div>

          </div>

        </div>

      </section>


      {/* AI CHATBOT */}

      <section className="px-6 mb-16">

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl">

          <h2 className="text-4xl font-bold text-green-400 mb-6">

            AI Fitness Coach

          </h2>

          <ChatBot />

        </div>

      </section>


      {/* QUICK ACCESS */}

      <section className="px-6 pb-20">

        <h2 className="text-5xl font-bold text-green-400 mb-12 text-center">

          Quick Access

        </h2>


        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">


          {/* WORKOUTS */}

          <Link to="/workouts">

            <div className="bg-zinc-900 hover:bg-zinc-800 transition duration-300 border border-zinc-800 rounded-3xl p-10 shadow-xl">

              <Dumbbell
                size={42}
                className="text-green-400 mb-5"
              />

              <h1 className="text-4xl font-bold text-green-400 mb-4">

                Workouts

              </h1>

              <p className="text-zinc-400 text-lg">

                Track workouts and plans.

              </p>

            </div>

          </Link>


          {/* NUTRITION */}

          <Link to="/nutrition">

            <div className="bg-zinc-900 hover:bg-zinc-800 transition duration-300 border border-zinc-800 rounded-3xl p-10 shadow-xl">

              <Apple
                size={42}
                className="text-green-400 mb-5"
              />

              <h1 className="text-4xl font-bold text-green-400 mb-4">

                Nutrition

              </h1>

              <p className="text-zinc-400 text-lg">

                Monitor meals and calories.

              </p>

            </div>

          </Link>


          {/* SLEEP */}

          <Link to="/sleep">

            <div className="bg-zinc-900 hover:bg-zinc-800 transition duration-300 border border-zinc-800 rounded-3xl p-10 shadow-xl">

              <Moon
                size={42}
                className="text-purple-400 mb-5"
              />

              <h1 className="text-4xl font-bold text-green-400 mb-4">

                Sleep

              </h1>

              <p className="text-zinc-400 text-lg">

                Improve recovery and sleep.

              </p>

            </div>

          </Link>


          {/* AI COACH */}

          <Link to="/ai-coach">

            <div className="bg-zinc-900 hover:bg-zinc-800 transition duration-300 border border-zinc-800 rounded-3xl p-10 shadow-xl">

              <Brain
                size={42}
                className="text-cyan-400 mb-5"
              />

              <h1 className="text-4xl font-bold text-green-400 mb-4">

                AI Coach

              </h1>

              <p className="text-zinc-400 text-lg">

                Smart fitness recommendations.

              </p>

            </div>

          </Link>


          {/* ANALYTICS */}

          <Link to="/analytics">

            <div className="bg-zinc-900 hover:bg-zinc-800 transition duration-300 border border-zinc-800 rounded-3xl p-10 shadow-xl">

              <BarChart3
                size={42}
                className="text-yellow-400 mb-5"
              />

              <h1 className="text-4xl font-bold text-green-400 mb-4">

                Analytics

              </h1>

              <p className="text-zinc-400 text-lg">

                View fitness progress reports.

              </p>

            </div>

          </Link>


          {/* WATER */}

          <Link to="/water-tracker">

            <div className="bg-zinc-900 hover:bg-zinc-800 transition duration-300 border border-zinc-800 rounded-3xl p-10 shadow-xl">

              <Droplets
                size={42}
                className="text-cyan-400 mb-5"
              />

              <h1 className="text-4xl font-bold text-green-400 mb-4">

                Water Tracker

              </h1>

              <p className="text-zinc-400 text-lg">

                Track daily hydration easily.

              </p>

            </div>

          </Link>


        </div>

      </section>

    </div>

  )
}


export default Dashboard
