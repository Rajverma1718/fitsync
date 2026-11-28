import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"
import ChatBot from "../components/ChatBot"
import AICoach from "../components/AICoach"
import AIRecommendations from "../components/AIRecommendations"

import {
  Brain,
  Droplets,
  Moon,
  Flame,
  Dumbbell,
  Activity,
  Trophy
} from "lucide-react"

import {
  getTodayData,
  getFitnessScore,
  getWorkoutStreak
} from "../utils/dailyStorage"


function AICoachPage() {

  const [analysis, setAnalysis] = useState({

    water: 0,

    sleep: 0,

    calories: 0,

    workouts: 0,

    score: 0,

    streak: 0

  })


  // ==========================================================
  // LOAD TODAY'S ANALYSIS DATA
  // ==========================================================

  useEffect(() => {

    const today = getTodayData()

    setAnalysis({

      water:
        today?.water || 0,

      sleep:
        today?.sleep || 0,

      calories:
        today?.calories || 0,

      workouts:
        today?.workouts || 0,

      score:
        getFitnessScore(),

      streak:
        getWorkoutStreak()

    })

  }, [])


  // ==========================================================
  // AI RECOVERY STATUS
  // ==========================================================

  let recoveryStatus =
    "Poor Recovery"

  let recoveryColor =
    "text-red-400"


  if (
    analysis.sleep >= 7 &&
    analysis.water >= 3
  ) {

    recoveryStatus =
      "Excellent Recovery"

    recoveryColor =
      "text-green-400"

  }

  else if (
    analysis.sleep >= 6
  ) {

    recoveryStatus =
      "Moderate Recovery"

    recoveryColor =
      "text-yellow-400"

  }


  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">


      {/* ======================================================
          BACKGROUND
      ====================================================== */}

      <div className="fixed inset-0 -z-10">

        <div className="absolute top-10 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      </div>


      {/* ======================================================
          NAVBAR
      ====================================================== */}

      <Navbar />


      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="pt-32 pb-16 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full shadow-[0_0_40px_rgba(34,197,94,0.25)]">

            <Brain
              size={60}
              className="text-green-400"
            />

          </div>

        </div>


        <h1 className="text-6xl font-bold text-green-400 mb-6">

          AI Fitness Coach

        </h1>


        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto">

          Smart AI-powered fitness
          analysis, recovery tracking
          and personalized health
          recommendations.

        </p>

      </div>


      {/* ======================================================
          AI STATS
      ====================================================== */}

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-6 mb-14">


        {/* FITNESS SCORE */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <Trophy
            size={40}
            className="text-yellow-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {analysis.score}%

          </h2>

          <p className="text-zinc-400 mt-2">

            Fitness Score

          </p>

        </div>


        {/* WORKOUT STREAK */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <Flame
            size={40}
            className="text-orange-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {analysis.streak}

          </h2>

          <p className="text-zinc-400 mt-2">

            Workout Streak

          </p>

        </div>


        {/* RECOVERY */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <Activity
            size={40}
            className={`${recoveryColor} mx-auto mb-4`}
          />

          <h2
            className={`text-4xl font-bold ${recoveryColor}`}
          >

            {recoveryStatus}

          </h2>

          <p className="text-zinc-400 mt-2">

            AI Recovery Status

          </p>

        </div>


        {/* TODAY'S WORKOUTS */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <Dumbbell
            size={40}
            className="text-cyan-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {analysis.workouts}

          </h2>

          <p className="text-zinc-400 mt-2">

            Today's Workouts

          </p>

        </div>

      </section>


      {/* ======================================================
          AI ANALYSIS
      ====================================================== */}

      <section className="grid lg:grid-cols-2 gap-8 px-6 mb-14">


        {/* ====================================================
            HEALTH ANALYSIS
        ==================================================== */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-8">

            <Brain
              size={40}
              className="text-green-400"
            />

            <h2 className="text-4xl font-bold text-green-400">

              AI Analysis

            </h2>

          </div>


          <div className="space-y-6">


            {/* WATER */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-5 flex justify-between items-center">

              <div className="flex items-center gap-4">

                <Droplets
                  size={28}
                  className="text-cyan-400"
                />

                <span className="text-xl">

                  Water Intake

                </span>

              </div>


              <span className="text-cyan-400 text-2xl font-bold">

                {analysis.water}L

              </span>

            </div>


            {/* SLEEP */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-5 flex justify-between items-center">

              <div className="flex items-center gap-4">

                <Moon
                  size={28}
                  className="text-purple-400"
                />

                <span className="text-xl">

                  Sleep

                </span>

              </div>


              <span className="text-purple-400 text-2xl font-bold">

                {analysis.sleep}h

              </span>

            </div>


            {/* CALORIES */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-5 flex justify-between items-center">

              <div className="flex items-center gap-4">

                <Flame
                  size={28}
                  className="text-orange-400"
                />

                <span className="text-xl">

                  Calories Burned

                </span>

              </div>


              <span className="text-orange-400 text-2xl font-bold">

                {analysis.calories}

              </span>

            </div>

          </div>

        </div>


        {/* ====================================================
            PERSONALIZED RECOMMENDATIONS
        ==================================================== */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl overflow-hidden">

          <AIRecommendations />

        </div>

      </section>


      {/* ======================================================
          AI COACH
      ====================================================== */}

      <section className="px-6 pb-20">

        <div className="grid lg:grid-cols-2 gap-8">


          {/* AI COACH */}

          <AICoach />


          {/* AI FITNESS CHAT */}

          <div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 h-full">

              <h2 className="text-4xl font-bold text-green-400 mb-6">

                AI Fitness Chat

              </h2>

              <ChatBot />

            </div>

          </div>

        </div>

      </section>


    </div>

  )
}


export default AICoachPage