import Navbar from "../components/Navbar"

import BMI from "../components/BMI"

import {
  Activity,
  HeartPulse,
  Scale,
  Ruler
} from "lucide-react"

function BMIPage() {

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-400/10 rounded-full blur-3xl animate-bounce"></div>

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HEADER */}
      <div className="pt-32 pb-16 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full animate-pulse">

            <Activity
              size={55}
              className="text-green-400"
            />

          </div>

        </div>

        <h1 className="text-6xl font-extrabold text-green-400 mb-6 tracking-wide">

          BMI Center

        </h1>

        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto leading-relaxed">

          Calculate your body mass index,
          monitor your health condition
          and track fitness progress.

        </p>

      </div>

      {/* LIVE STATS */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-6 mb-14">

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg hover:scale-105 transition">

          <HeartPulse
            size={42}
            className="text-red-400 mx-auto mb-4 animate-pulse"
          />

          <h2 className="text-5xl font-bold text-green-400">

            Healthy

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Health Status

          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg hover:scale-105 transition">

          <Scale
            size={42}
            className="text-yellow-400 mx-auto mb-4 animate-bounce"
          />

          <h2 className="text-5xl font-bold text-green-400">

            66kg

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Current Weight

          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg hover:scale-105 transition">

          <Ruler
            size={42}
            className="text-cyan-400 mx-auto mb-4 animate-pulse"
          />

          <h2 className="text-5xl font-bold text-green-400">

            170cm

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Height

          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg hover:scale-105 transition">

          <Activity
            size={42}
            className="text-green-400 mx-auto mb-4 animate-bounce"
          />

          <h2 className="text-5xl font-bold text-green-400">

            Fit

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Body Condition

          </p>

        </div>

      </section>

      {/* BMI COMPONENT */}
      <section className="px-6 pb-20">

        <div className="bg-zinc-900/90 backdrop-blur-lg rounded-3xl p-6 border border-green-500/30 shadow-2xl hover:shadow-green-500/20 transition duration-300">

          <BMI />

        </div>

      </section>

    </div>
  )
}

export default BMIPage