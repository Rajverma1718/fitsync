import { Link } from "react-router-dom"

import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Features from "../components/Features"
import Footer from "../components/Footer"

import {
  Brain,
  Dumbbell,
  Apple,
  Moon,
  Activity,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Zap,
  TrendingUp
} from "lucide-react"


function Home() {

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">


      {/* ========================================================
          GLOBAL BACKGROUND
      ======================================================== */}

      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[120px]" />

        <div className="absolute top-[35%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]" />

        <div className="absolute bottom-0 left-[35%] w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[120px]" />

      </div>


      {/* ========================================================
          NAVBAR
      ======================================================== */}

      <Navbar />


      {/* ========================================================
          HERO
      ======================================================== */}

      <Hero />


      {/* ========================================================
          WHY FITSYNC
      ======================================================== */}

      <section className="px-6 py-24 relative">

        <div className="max-w-6xl mx-auto">

          <div className="relative bg-zinc-900/80 border border-green-500/20 rounded-[40px] p-8 md:p-16 shadow-2xl backdrop-blur-xl overflow-hidden">


            {/* Decorative Glow */}

            <div className="absolute top-[-150px] right-[-150px] w-96 h-96 bg-green-500/10 rounded-full blur-[100px]" />


            <div className="relative text-center">


              <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-5 py-2 mb-7">

                <Sparkles
                  size={18}
                  className="text-green-400"
                />

                <span className="text-green-400 font-semibold">

                  Intelligent Fitness Ecosystem

                </span>

              </div>


              <h1 className="text-5xl md:text-6xl font-extrabold text-green-400 mb-8">

                Why FitSync?

              </h1>


              <p className="max-w-5xl mx-auto text-zinc-300 text-xl md:text-2xl leading-relaxed">

                FitSync is a smart AI-powered fitness ecosystem designed to help you track workouts, nutrition, hydration, recovery, sleep quality, activity and overall fitness growth.

              </p>

            </div>


            {/* ==================================================
                CORE MODULES
            ================================================== */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-14">


              {/* WORKOUT */}

              <div className="group bg-black/80 border border-zinc-800 rounded-3xl p-7 hover:border-green-500/40 hover:-translate-y-1 transition-all duration-300">

                <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center mb-6">

                  <Dumbbell
                    size={28}
                    className="text-green-400"
                  />

                </div>


                <h2 className="text-2xl font-bold text-white mb-3">

                  Workouts

                </h2>


                <p className="text-zinc-400 text-base leading-relaxed">

                  Track exercises, workout duration, calories burned and training consistency.

                </p>

              </div>


              {/* NUTRITION */}

              <div className="group bg-black/80 border border-zinc-800 rounded-3xl p-7 hover:border-orange-500/40 hover:-translate-y-1 transition-all duration-300">

                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6">

                  <Apple
                    size={28}
                    className="text-orange-400"
                  />

                </div>


                <h2 className="text-2xl font-bold text-white mb-3">

                  Nutrition

                </h2>


                <p className="text-zinc-400 text-base leading-relaxed">

                  Monitor meals, calories, protein, carbohydrates and fats against your goals.

                </p>

              </div>


              {/* RECOVERY */}

              <div className="group bg-black/80 border border-zinc-800 rounded-3xl p-7 hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300">

                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6">

                  <Moon
                    size={28}
                    className="text-purple-400"
                  />

                </div>


                <h2 className="text-2xl font-bold text-white mb-3">

                  Recovery

                </h2>


                <p className="text-zinc-400 text-base leading-relaxed">

                  Monitor sleep duration and recovery patterns to support better performance.

                </p>

              </div>


              {/* ANALYTICS */}

              <div className="group bg-black/80 border border-zinc-800 rounded-3xl p-7 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300">

                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-6">

                  <TrendingUp
                    size={28}
                    className="text-cyan-400"
                  />

                </div>


                <h2 className="text-2xl font-bold text-white mb-3">

                  Analytics

                </h2>


                <p className="text-zinc-400 text-base leading-relaxed">

                  Visualize your progress with fitness reports, statistics and performance insights.

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          MACHINE LEARNING SECTION
      ======================================================== */}

      <section className="px-6 py-24">

        <div className="max-w-6xl mx-auto">

          <div className="relative bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-cyan-500/20 rounded-[40px] p-8 md:p-14 overflow-hidden shadow-2xl">


            {/* Glow */}

            <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />

            <div className="absolute bottom-[-100px] left-[-100px] w-80 h-80 bg-green-500/10 rounded-full blur-[100px]" />


            <div className="relative grid lg:grid-cols-2 gap-14 items-center">


              {/* LEFT */}

              <div>

                <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-5 py-2 mb-6">

                  <Brain
                    size={18}
                    className="text-cyan-400"
                  />

                  <span className="text-cyan-400 font-semibold">

                    Machine Learning Layer

                  </span>

                </div>


                <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">

                  From Health Data

                  <span className="text-green-400">

                    {" "}to Intelligent Insights

                  </span>

                </h2>


                <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-8">

                  FitSync combines your tracked health data with a machine learning prediction layer to understand activity patterns and provide personalized fitness guidance.

                </p>


                <div className="space-y-4">


                  <div className="flex items-center gap-4">

                    <CheckCircle2
                      size={22}
                      className="text-green-400 shrink-0"
                    />

                    <span className="text-zinc-300">

                      Personalized health data analysis

                    </span>

                  </div>


                  <div className="flex items-center gap-4">

                    <CheckCircle2
                      size={22}
                      className="text-green-400 shrink-0"
                    />

                    <span className="text-zinc-300">

                      Machine learning activity prediction

                    </span>

                  </div>


                  <div className="flex items-center gap-4">

                    <CheckCircle2
                      size={22}
                      className="text-green-400 shrink-0"
                    />

                    <span className="text-zinc-300">

                      Data-driven personalized recommendations

                    </span>

                  </div>

                </div>

              </div>


              {/* RIGHT - ML FLOW */}

              <div className="bg-black/70 border border-zinc-800 rounded-3xl p-7 md:p-9">

                <div className="text-sm text-zinc-500 uppercase tracking-widest mb-6">

                  Intelligent Pipeline

                </div>


                <div className="space-y-4">


                  {/* HEALTH DATA */}

                  <div className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

                    <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center">

                      <Activity
                        size={22}
                        className="text-green-400"
                      />

                    </div>


                    <div>

                      <p className="font-bold text-white">

                        Health Monitoring

                      </p>

                      <p className="text-sm text-zinc-500">

                        Steps • Workout • Nutrition • Sleep

                      </p>

                    </div>

                  </div>


                  <div className="flex justify-center">

                    <ArrowRight
                      size={22}
                      className="text-zinc-600 rotate-90"
                    />

                  </div>


                  {/* ML */}

                  <div className="flex items-center gap-4 bg-zinc-900 border border-cyan-500/20 rounded-2xl p-5">

                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 flex items-center justify-center">

                      <Brain
                        size={22}
                        className="text-cyan-400"
                      />

                    </div>


                    <div>

                      <p className="font-bold text-white">

                        ML Activity Prediction

                      </p>

                      <p className="text-sm text-zinc-500">

                        Random Forest prediction layer

                      </p>

                    </div>

                  </div>


                  <div className="flex justify-center">

                    <ArrowRight
                      size={22}
                      className="text-zinc-600 rotate-90"
                    />

                  </div>


                  {/* RECOMMENDATIONS */}

                  <div className="flex items-center gap-4 bg-zinc-900 border border-purple-500/20 rounded-2xl p-5">

                    <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center">

                      <Sparkles
                        size={22}
                        className="text-purple-400"
                      />

                    </div>


                    <div>

                      <p className="font-bold text-white">

                        Personalized Recommendations

                      </p>

                      <p className="text-sm text-zinc-500">

                        Actionable fitness guidance

                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          FEATURES
      ======================================================== */}

      <section
        id="features"
        className="px-6 py-20"
      >

        <Features />

      </section>


      {/* ========================================================
          BENEFITS
      ======================================================== */}

      <section className="px-6 py-24">

        <div className="max-w-6xl mx-auto">


          <div className="text-center mb-14">

            <p className="text-green-400 font-semibold uppercase tracking-widest mb-4">

              Built For Your Progress

            </p>


            <h2 className="text-4xl md:text-5xl font-extrabold text-white">

              Everything You Need In One Place

            </h2>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


            {/* TRACK */}

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-3xl p-8 hover:border-green-500/30 transition">

              <Activity
                size={34}
                className="text-green-400 mb-6"
              />

              <h3 className="text-2xl font-bold mb-3">

                Track Everything

              </h3>

              <p className="text-zinc-400 leading-relaxed">

                Keep your workouts, nutrition, hydration, sleep, steps and fitness measurements organized in one ecosystem.

              </p>

            </div>


            {/* ANALYZE */}

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-3xl p-8 hover:border-cyan-500/30 transition">

              <Brain
                size={34}
                className="text-cyan-400 mb-6"
              />

              <h3 className="text-2xl font-bold mb-3">

                Analyze With AI

              </h3>

              <p className="text-zinc-400 leading-relaxed">

                Transform your tracked information into intelligent insights using AI and machine learning.

              </p>

            </div>


            {/* IMPROVE */}

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-3xl p-8 hover:border-purple-500/30 transition">

              <TrendingUp
                size={34}
                className="text-purple-400 mb-6"
              />

              <h3 className="text-2xl font-bold mb-3">

                Improve Continuously

              </h3>

              <p className="text-zinc-400 leading-relaxed">

                Follow personalized recommendations and use your progress reports to build better habits.

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          CTA
      ======================================================== */}

      <section className="px-6 py-24 relative">

        <div className="max-w-5xl mx-auto relative overflow-hidden bg-zinc-900/90 border border-green-500/20 rounded-[40px] p-10 md:p-16 text-center shadow-2xl">


          <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-green-500/10 rounded-full blur-[100px]" />


          <div className="relative">


            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-5 py-2 mb-7">

              <Zap
                size={18}
                className="text-green-400"
              />

              <span className="text-green-400 font-semibold">

                Start Your Transformation

              </span>

            </div>


            <h1 className="text-5xl md:text-6xl font-extrabold text-green-400 mb-8 leading-tight">

              Ready To Transform Yourself?

            </h1>


            <p className="text-zinc-400 text-xl md:text-2xl mb-12 leading-relaxed max-w-3xl mx-auto">

              Start your AI-powered fitness journey and build smarter habits with tracking, analytics, machine learning and personalized recommendations.

            </p>


            <div className="flex flex-col sm:flex-row justify-center gap-4">


              <Link
                to={
                  localStorage.getItem("token")
                    ? "/dashboard"
                    : "/register"
                }
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-emerald-400 hover:from-green-400 hover:to-emerald-300 text-black px-10 py-5 rounded-2xl text-xl font-bold shadow-[0_0_40px_rgba(34,197,94,0.35)] hover:scale-[1.03] transition-all duration-300"
              >

                {localStorage.getItem("token")
                  ? "Open Dashboard"
                  : "Start Journey"
                }

                <ArrowRight
                  size={24}
                />

              </Link>


              <a
                href="#features"
                className="inline-flex items-center justify-center gap-3 bg-black border border-zinc-700 hover:border-green-500/50 px-10 py-5 rounded-2xl text-xl font-bold text-white hover:text-green-400 transition-all duration-300"
              >

                Explore Features

              </a>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          FOOTER
      ======================================================== */}

      <Footer />


    </div>
  )
}


export default Home
