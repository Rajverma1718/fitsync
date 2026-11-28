import { useState } from "react"

import Navbar from "../components/Navbar"

import WaterTracker from "../components/WaterTracker"

import {
  Droplets,
  Waves,
  Activity,
  GlassWater
} from "lucide-react"

function WaterTrackerPage() {

  const [water, setWater] = useState(2.4)

  const goal = 4

  const percentage = Math.min(
    (water / goal) * 100,
    100
  )

  const glasses = Math.round(
    (water * 1000) / 250
  )

  const healthStatus =
    percentage >= 100
      ? "Excellent"
      : percentage >= 70
      ? "Good"
      : percentage >= 40
      ? "Average"
      : "Low"

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-bounce"></div>

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HEADER */}
      <div className="pt-32 pb-16 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-cyan-500/10 border border-cyan-500 p-5 rounded-full animate-pulse">

            <Droplets
              size={55}
              className="text-cyan-400"
            />

          </div>

        </div>

        <h1 className="text-6xl font-extrabold text-cyan-400 mb-6 tracking-wide">

          Hydration Center

        </h1>

        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto leading-relaxed">

          Track your daily water intake,
          improve hydration and maintain
          peak body performance.

        </p>

      </div>

      {/* LIVE STATS */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-6 mb-14">

        <div className="bg-zinc-900 border border-cyan-500 rounded-3xl p-8 text-center shadow-lg hover:scale-105 transition">

          <Droplets
            size={42}
            className="text-cyan-400 mx-auto mb-4 animate-pulse"
          />

          <h2 className="text-5xl font-bold text-cyan-400">

            {water}L

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Water Intake

          </p>

        </div>

        <div className="bg-zinc-900 border border-cyan-500 rounded-3xl p-8 text-center shadow-lg hover:scale-105 transition">

          <GlassWater
            size={42}
            className="text-blue-400 mx-auto mb-4 animate-bounce"
          />

          <h2 className="text-5xl font-bold text-cyan-400">

            {glasses}

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Glasses Today

          </p>

        </div>

        <div className="bg-zinc-900 border border-cyan-500 rounded-3xl p-8 text-center shadow-lg hover:scale-105 transition">

          <Waves
            size={42}
            className="text-cyan-300 mx-auto mb-4 animate-pulse"
          />

          <h2 className="text-5xl font-bold text-cyan-400">

            {Math.round(percentage)}%

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Hydration Goal

          </p>

        </div>

        <div className="bg-zinc-900 border border-cyan-500 rounded-3xl p-8 text-center shadow-lg hover:scale-105 transition">

          <Activity
            size={42}
            className="text-green-400 mx-auto mb-4 animate-bounce"
          />

          <h2 className="text-5xl font-bold text-cyan-400">

            {healthStatus}

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Health Status

          </p>

        </div>

      </section>

      {/* WATER TRACKER */}
      <section className="px-6 pb-20">

        <div className="bg-zinc-900/90 backdrop-blur-lg rounded-3xl p-6 border border-cyan-500/30 shadow-2xl hover:shadow-cyan-500/20 transition duration-300">

          <WaterTracker
            water={water}
            setWater={setWater}
          />

        </div>

      </section>

    </div>
  )
}

export default WaterTrackerPage