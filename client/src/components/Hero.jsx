import { Link } from "react-router-dom"

import {
  Brain,
  Activity,
  Dumbbell,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight
} from "lucide-react"


function Hero() {

  const token =
    localStorage.getItem("token")


  return (

    <section className="relative min-h-screen bg-black text-white flex items-center justify-center overflow-hidden">


      {/* ========================================================
          BACKGROUND
      ======================================================== */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">


        {/* Green Glow */}

        <div className="absolute top-[-150px] left-[10%] w-[450px] h-[450px] bg-green-500/10 rounded-full blur-[130px]" />


        {/* Purple Glow */}

        <div className="absolute bottom-[-150px] right-[5%] w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[130px]" />


        {/* Cyan Glow */}

        <div className="absolute top-[35%] left-[45%] w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px]" />


        {/* Horizontal Lines */}

        <div className="absolute top-[25%] left-0 w-full h-px bg-gradient-to-r from-transparent via-green-400/20 to-transparent" />

        <div className="absolute bottom-[25%] left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent" />


        {/* Grid */}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize:
              "60px 60px"
          }}
        />

      </div>


      {/* ========================================================
          HERO CONTENT
      ======================================================== */}

      <div className="relative z-10 text-center px-6 max-w-7xl mx-auto pt-28 pb-20">


        {/* ======================================================
            STATUS BADGE
        ====================================================== */}

        <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 rounded-full border border-green-500/20 bg-green-500/5 backdrop-blur-md shadow-[0_0_30px_rgba(34,197,94,0.08)]">

          <span className="relative flex h-3 w-3">

            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60 animate-ping" />

            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />

          </span>


          <span className="text-green-400 text-xs md:text-sm tracking-[0.22em] uppercase font-semibold">

            AI Powered Fitness Platform

          </span>

        </div>


        {/* ======================================================
            TITLE
        ====================================================== */}

        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tight">

          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-purple-400 drop-shadow-[0_0_40px_rgba(34,197,94,0.2)]">

            FitSync

          </span>

        </h1>


        {/* ======================================================
            SUBTITLE
        ====================================================== */}

        <div className="mt-8 flex items-center justify-center gap-3">

          <div className="hidden sm:block w-12 h-px bg-gradient-to-r from-transparent to-green-400/50" />

          <p className="text-green-400/80 font-semibold tracking-widest uppercase text-sm">

            Track • Analyze • Improve

          </p>

          <div className="hidden sm:block w-12 h-px bg-gradient-to-l from-transparent to-green-400/50" />

        </div>


        {/* ======================================================
            DESCRIPTION
        ====================================================== */}

        <p className="mt-8 text-lg sm:text-xl md:text-2xl text-zinc-300 max-w-5xl mx-auto leading-relaxed">

          AI-powered fitness ecosystem for workouts,
          nutrition, hydration, sleep recovery,
          analytics and intelligent health tracking.

        </p>


        {/* ======================================================
            BUTTONS
        ====================================================== */}

        <div className="flex flex-col sm:flex-row gap-5 justify-center mt-12">


          {/* MAIN CTA */}

          <Link
            to={
              token
                ? "/dashboard"
                : "/register"
            }
            className="group"
          >

            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-emerald-400 hover:from-green-400 hover:to-emerald-300 text-black transition-all duration-300 shadow-[0_0_40px_rgba(34,197,94,0.3)] hover:shadow-[0_0_55px_rgba(34,197,94,0.45)] hover:scale-[1.03] px-10 md:px-12 py-5 rounded-2xl text-xl font-bold">

              {token
                ? "Open Dashboard"
                : "Start Journey"
              }

              <ArrowRight
                size={23}
                className="group-hover:translate-x-1 transition-transform"
              />

            </button>

          </Link>


          {/* FEATURES */}

          <a
            href="#features"
            className="group"
          >

            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-purple-400/20 bg-white/[0.03] backdrop-blur-md hover:bg-purple-500/10 hover:border-purple-400/40 transition-all duration-300 px-10 md:px-12 py-5 rounded-2xl text-xl font-semibold">

              Explore Features

              <Sparkles
                size={21}
                className="text-purple-400 group-hover:rotate-12 transition-transform"
              />

            </button>

          </a>

        </div>


        {/* ======================================================
            LIVE PLATFORM STATS
        ====================================================== */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16 max-w-5xl mx-auto">


          {/* ====================================================
              AI COACHING
          ==================================================== */}

          <div className="group relative bg-zinc-900/70 backdrop-blur-xl border border-green-500/20 rounded-3xl p-7 shadow-2xl hover:border-green-500/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />


            <div className="relative flex flex-col items-center">

              <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-5">

                <Brain
                  size={30}
                  className="text-green-400"
                />

              </div>


              <h2 className="text-5xl font-black text-green-400">

                24/7

              </h2>


              <p className="text-zinc-400 text-lg mt-2">

                AI Coaching

              </p>

            </div>

          </div>


          {/* ====================================================
              WORKOUTS
          ==================================================== */}

          <div className="group relative bg-zinc-900/70 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-7 shadow-2xl hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />


            <div className="relative flex flex-col items-center">

              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-5">

                <Dumbbell
                  size={30}
                  className="text-purple-400"
                />

              </div>


              <h2 className="text-5xl font-black text-purple-400">

                50K+

              </h2>


              <p className="text-zinc-400 text-lg mt-2">

                Workouts Tracked

              </p>

            </div>

          </div>


          {/* ====================================================
              MACHINE LEARNING
          ==================================================== */}

          <div className="group relative bg-zinc-900/70 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-7 shadow-2xl hover:border-cyan-500/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />


            <div className="relative flex flex-col items-center">

              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5">

                <Activity
                  size={30}
                  className="text-cyan-400"
                />

              </div>


              <h2 className="text-3xl md:text-4xl font-black text-cyan-400">

                ML-Based

              </h2>


              <p className="text-zinc-400 text-lg mt-2">

                Activity Prediction

              </p>

            </div>

          </div>

        </div>


        {/* ======================================================
            PLATFORM CAPABILITIES
        ====================================================== */}

        <div className="mt-12 flex flex-wrap justify-center gap-3">


          <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:border-green-500/30 transition">

            <Dumbbell
              size={17}
              className="text-green-400"
            />

            Workout Tracking

          </div>


          <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:border-cyan-500/30 transition">

            <Activity
              size={17}
              className="text-cyan-400"
            />

            Smart Analytics

          </div>


          <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:border-purple-500/30 transition">

            <Brain
              size={17}
              className="text-purple-400"
            />

            ML Prediction

          </div>


          <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:border-cyan-500/30 transition">

            <ShieldCheck
              size={17}
              className="text-cyan-400"
            />

            Secure Tracking

          </div>


          <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:border-yellow-500/30 transition">

            <Zap
              size={17}
              className="text-yellow-400"
            />

            Real-Time Insights

          </div>

        </div>


        {/* ======================================================
            BOTTOM INDICATOR
        ====================================================== */}

        <div className="mt-14 flex justify-center">

          <div className="flex items-center gap-3 text-zinc-600 text-sm">

            <span className="w-8 h-px bg-zinc-800" />

            <span>

              Personalized fitness starts with your data

            </span>

            <span className="w-8 h-px bg-zinc-800" />

          </div>

        </div>


      </div>

    </section>
  )
}


export default Hero
