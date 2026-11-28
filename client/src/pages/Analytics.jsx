import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import {
  BarChart3,
  Dumbbell,
  Flame,
  Droplets,
  Moon,
  Trophy,
  Activity,
  CalendarDays,
  Brain,
  TrendingUp,
  HeartPulse,
  Footprints
} from "lucide-react"

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts"

import {
  getWorkoutStreak,
  getFitnessScore,
  getWeeklyData,
  getMonthlyData,
  getDailyData
} from "../utils/dailyStorage"

import { getSteps } from "../api/stepsApi"


function Analytics() {

  // ============================================================
  // STATS
  // ============================================================

  const [stats, setStats] =
    useState({

      totalDays: 0,

      totalWorkouts: 0,

      totalCalories: 0,

      avgWater: 0,

      avgSleep: 0,

      totalSteps: 0,

      averageSteps: 0,

      stepGoalAchievement: 0,

      completedStepDays: 0,

      bestDay: "No Data",

      progress: 0,

      streak: 0,

      score: 0

    })


  // ============================================================
  // HISTORY
  // ============================================================

  const [history, setHistory] =
    useState([])


  const [weeklyData, setWeeklyData] =
    useState([])


  const [monthlyData, setMonthlyData] =
    useState([])


  const [stepsHistory, setStepsHistory] =
    useState([])


  const [stepsLoading, setStepsLoading] =
    useState(true)


  // ============================================================
  // LOAD ANALYTICS DATA
  // ============================================================

  useEffect(() => {

    const loadAnalytics = async () => {

      // --------------------------------------------------------
      // DAILY FITNESS DATA
      // --------------------------------------------------------

      const dailyData =
        getDailyData()


      const reversedData =
        [...dailyData].reverse()


      setHistory(
        reversedData
      )


      setWeeklyData(
        getWeeklyData()
      )


      setMonthlyData(
        getMonthlyData()
      )


      // --------------------------------------------------------
      // TOTAL DAYS
      // --------------------------------------------------------

      const totalDays =
        dailyData.length


      // --------------------------------------------------------
      // TOTAL WORKOUTS
      // --------------------------------------------------------

      const totalWorkouts =
        dailyData.reduce(
          (acc, item) =>
            acc +
            Number(
              item.workouts || 0
            ),
          0
        )


      // --------------------------------------------------------
      // TOTAL CALORIES
      // --------------------------------------------------------

      const totalCalories =
        dailyData.reduce(
          (acc, item) =>
            acc +
            Number(
              item.calories || 0
            ),
          0
        )


      // --------------------------------------------------------
      // WATER
      // --------------------------------------------------------

      const totalWater =
        dailyData.reduce(
          (acc, item) =>
            acc +
            Number(
              item.water || 0
            ),
          0
        )


      const avgWater =
        totalDays > 0
          ? (
              totalWater /
              totalDays
            ).toFixed(1)
          : 0


      // --------------------------------------------------------
      // SLEEP
      // --------------------------------------------------------

      const totalSleep =
        dailyData.reduce(
          (acc, item) =>
            acc +
            Number(
              item.sleep || 0
            ),
          0
        )


      const avgSleep =
        totalDays > 0
          ? (
              totalSleep /
              totalDays
            ).toFixed(1)
          : 0


      // --------------------------------------------------------
      // BEST DAY
      // --------------------------------------------------------

      let bestDay =
        "No Data"


      let bestCalories =
        0


      dailyData.forEach(
        (item) => {

          if (
            Number(item.calories || 0) >
            bestCalories
          ) {

            bestCalories =
              Number(
                item.calories || 0
              )


            bestDay =
              item.date

          }

        }
      )


      // --------------------------------------------------------
      // FITNESS SCORE
      // --------------------------------------------------------

      const progress =
        getFitnessScore()


      // --------------------------------------------------------
      // STEPS
      // --------------------------------------------------------

      let stepRecords = []


      try {

        const response =
          await getSteps()


        if (
          Array.isArray(response)
        ) {

          stepRecords =
            response

        }

        else if (
          response &&
          Array.isArray(
            response.steps
          )
        ) {

          stepRecords =
            response.steps

        }

        else if (
          response &&
          Array.isArray(
            response.data
          )
        ) {

          stepRecords =
            response.data

        }

      } catch (error) {

        console.error(
          "Failed to load steps:",
          error
        )

        stepRecords = []

      }


      // --------------------------------------------------------
      // STEP TOTAL
      // --------------------------------------------------------

      const totalSteps =
        stepRecords.reduce(
          (acc, item) =>
            acc +
            Number(
              item.steps || 0
            ),
          0
        )


      // --------------------------------------------------------
      // AVERAGE STEPS
      // --------------------------------------------------------

      const averageSteps =
        stepRecords.length > 0
          ? Math.round(
              totalSteps /
              stepRecords.length
            )
          : 0


      // --------------------------------------------------------
      // STEP GOALS
      // --------------------------------------------------------

      const totalStepGoals =
        stepRecords.reduce(
          (acc, item) =>
            acc +
            Number(
              item.goal || 8000
            ),
          0
        )


      const stepGoalAchievement =
        totalStepGoals > 0
          ? Math.min(
              100,
              Math.round(
                (
                  totalSteps /
                  totalStepGoals
                ) *
                100
              )
            )
          : 0


      // --------------------------------------------------------
      // COMPLETED STEP DAYS
      // --------------------------------------------------------

      const completedStepDays =
        stepRecords.filter(
          item =>
            Number(
              item.steps || 0
            ) >=
            Number(
              item.goal || 8000
            )
        ).length


      // --------------------------------------------------------
      // STEP CHART DATA
      // --------------------------------------------------------

      const formattedSteps =
        [...stepRecords]
          .sort(
            (a, b) =>
              new Date(a.date) -
              new Date(b.date)
          )
          .map(
            (item) => ({

              date:
                new Date(
                  item.date
                ).toLocaleDateString(
                  "en-IN",
                  {
                    day: "2-digit",
                    month: "short"
                  }
                ),

              steps:
                Number(
                  item.steps || 0
                ),

              goal:
                Number(
                  item.goal || 8000
                )

            })
          )


      setStepsHistory(
        formattedSteps
      )


      // --------------------------------------------------------
      // FINAL STATS
      // --------------------------------------------------------

      setStats({

        totalDays,

        totalWorkouts,

        totalCalories,

        avgWater,

        avgSleep,

        totalSteps,

        averageSteps,

        stepGoalAchievement,

        completedStepDays,

        bestDay,

        progress,

        streak:
          getWorkoutStreak(),

        score:
          getFitnessScore()

      })


      setStepsLoading(
        false
      )

    }


    loadAnalytics()

  }, [])


  // ============================================================
  // PIE DATA
  // ============================================================

  const pieData = [

    {
      name:
        "Workouts",

      value:
        stats.totalWorkouts
    },

    {
      name:
        "Calories",

      value:
        stats.totalCalories
    },

    {
      name:
        "Water",

      value:
        Number(
          stats.avgWater
        ) * 10
    },

    {
      name:
        "Sleep",

      value:
        Number(
          stats.avgSleep
        ) * 10
    },

    {
      name:
        "Steps",

      value:
        stats.averageSteps > 0
          ? Math.max(
              1,
              Math.round(
                stats.averageSteps /
                1000
              )
            )
          : 0

    }

  ]


  const COLORS = [

    "#22c55e",

    "#06b6d4",

    "#eab308",

    "#a855f7",

    "#f97316"

  ]


  // ============================================================
  // AI INSIGHTS
  // ============================================================

  const aiInsights = []


  if (
    Number(
      stats.avgSleep
    ) < 7
  ) {

    aiInsights.push(
      "Sleep recovery is below optimal range. Aim for 7-9 hours."
    )

  }


  if (
    Number(
      stats.avgWater
    ) < 3
  ) {

    aiInsights.push(
      "Hydration levels are low. Increase daily water intake."
    )

  }


  if (
    stats.averageSteps > 0 &&
    stats.averageSteps < 5000
  ) {

    aiInsights.push(
      "Your average daily steps are low. Increase daily movement gradually."
    )

  }


  if (
    stats.averageSteps >= 8000
  ) {

    aiInsights.push(
      "Excellent daily activity level. Your average steps are meeting or exceeding the standard 8,000-step target."
    )

  }


  if (
    stats.totalWorkouts < 5
  ) {

    aiInsights.push(
      "Workout consistency needs improvement for better progress."
    )

  }


  if (
    stats.totalCalories < 2000
  ) {

    aiInsights.push(
      "Calorie burn trend is low. Add more activity or cardio."
    )

  }


  if (
    aiInsights.length === 0
  ) {

    aiInsights.push(
      "Excellent performance. Your fitness consistency, activity and recovery look strong."
    )

  }


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">


      {/* ========================================================
          BACKGROUND
      ======================================================== */}

      <div className="fixed inset-0 -z-10">

        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      </div>


      {/* ========================================================
          NAVBAR
      ======================================================== */}

      <Navbar />


      {/* ========================================================
          HEADER
      ======================================================== */}

      <div className="pt-32 pb-16 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full shadow-[0_0_40px_rgba(34,197,94,0.25)]">

            <BarChart3
              size={60}
              className="text-green-400"
            />

          </div>

        </div>


        <h1 className="text-6xl font-extrabold text-green-400 mb-6">

          Advanced Analytics

        </h1>


        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto leading-relaxed">

          Advanced AI-powered fitness,
          hydration, recovery, activity
          and performance analytics.

        </p>

      </div>


      {/* ========================================================
          TOP STATS
      ======================================================== */}

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 px-6 mb-14">


        {/* ACTIVE DAYS */}

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <CalendarDays
            size={40}
            className="text-cyan-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {stats.totalDays}

          </h2>

          <p className="text-zinc-400 mt-2">

            Active Days

          </p>

        </div>


        {/* WORKOUTS */}

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <Dumbbell
            size={40}
            className="text-green-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {stats.totalWorkouts}

          </h2>

          <p className="text-zinc-400 mt-2">

            Total Workouts

          </p>

        </div>


        {/* CALORIES */}

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <Flame
            size={40}
            className="text-orange-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {stats.totalCalories}

          </h2>

          <p className="text-zinc-400 mt-2">

            Calories Burned

          </p>

        </div>


        {/* STEPS */}

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <Footprints
            size={40}
            className="text-green-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {stepsLoading
              ? "..."
              : stats.totalSteps.toLocaleString()
            }

          </h2>

          <p className="text-zinc-400 mt-2">

            Total Steps

          </p>

        </div>


        {/* SCORE */}

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <Trophy
            size={40}
            className="text-pink-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {stats.score}%

          </h2>

          <p className="text-zinc-400 mt-2">

            Fitness Score

          </p>

        </div>

      </section>


      {/* ========================================================
          STEP SUMMARY
      ======================================================== */}

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 mb-14">


        {/* AVERAGE STEPS */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-5">

            <Activity
              size={36}
              className="text-cyan-400"
            />

            <h2 className="text-2xl font-bold text-green-400">

              Average Steps

            </h2>

          </div>

          <p className="text-5xl font-black text-white">

            {stepsLoading
              ? "..."
              : stats.averageSteps.toLocaleString()
            }

          </p>

          <p className="text-zinc-500 mt-2">

            steps per tracked day

          </p>

        </div>


        {/* GOAL ACHIEVEMENT */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-5">

            <TrendingUp
              size={36}
              className="text-yellow-400"
            />

            <h2 className="text-2xl font-bold text-green-400">

              Step Goal Achievement

            </h2>

          </div>

          <p className="text-5xl font-black text-white">

            {stepsLoading
              ? "..."
              : `${stats.stepGoalAchievement}%`
            }

          </p>

          <p className="text-zinc-500 mt-2">

            overall goal progress

          </p>

        </div>


        {/* COMPLETED DAYS */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-5">

            <Footprints
              size={36}
              className="text-green-400"
            />

            <h2 className="text-2xl font-bold text-green-400">

              Goal Days

            </h2>

          </div>

          <p className="text-5xl font-black text-white">

            {stepsLoading
              ? "..."
              : stats.completedStepDays
            }

          </p>

          <p className="text-zinc-500 mt-2">

            days step goal completed

          </p>

        </div>

      </section>


      {/* ========================================================
          MAIN CHARTS
      ======================================================== */}

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-8 px-6 mb-14">


        {/* CALORIES */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-8">

            <Flame
              size={36}
              className="text-orange-400"
            />

            <h2 className="text-3xl font-bold text-green-400">

              Calories Trend

            </h2>

          </div>


          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <AreaChart
              data={history}
            >

              <defs>

                <linearGradient
                  id="colorCalories"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >

                  <stop
                    offset="5%"
                    stopColor="#22c55e"
                    stopOpacity={0.8}
                  />

                  <stop
                    offset="95%"
                    stopColor="#22c55e"
                    stopOpacity={0}
                  />

                </linearGradient>

              </defs>


              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#27272a"
              />


              <XAxis
                dataKey="date"
                stroke="#a1a1aa"
              />


              <YAxis
                stroke="#a1a1aa"
              />


              <Tooltip />


              <Area
                type="monotone"
                dataKey="calories"
                stroke="#22c55e"
                fillOpacity={1}
                fill="url(#colorCalories)"
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>


        {/* WATER */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-8">

            <Droplets
              size={36}
              className="text-cyan-400"
            />

            <h2 className="text-3xl font-bold text-green-400">

              Hydration Analytics

            </h2>

          </div>


          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <LineChart
              data={history}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#27272a"
              />


              <XAxis
                dataKey="date"
                stroke="#a1a1aa"
              />


              <YAxis
                stroke="#a1a1aa"
              />


              <Tooltip />


              <Line
                type="monotone"
                dataKey="water"
                stroke="#06b6d4"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </section>


      {/* ========================================================
          STEPS TREND
      ======================================================== */}

      <section className="px-6 mb-14">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center justify-between mb-8">

            <div className="flex items-center gap-4">

              <Footprints
                size={38}
                className="text-green-400"
              />

              <div>

                <h2 className="text-3xl font-bold text-green-400">

                  Daily Steps Trend

                </h2>

                <p className="text-zinc-500 mt-1">

                  Your recorded steps compared with your daily goal.

                </p>

              </div>

            </div>


            <div className="hidden md:block text-right">

              <p className="text-zinc-500 text-sm">

                Average

              </p>

              <p className="text-2xl font-bold text-green-400">

                {stepsLoading
                  ? "..."
                  : stats.averageSteps.toLocaleString()
                }

              </p>

            </div>

          </div>


          {stepsHistory.length > 0 ? (

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <LineChart
                data={stepsHistory}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#27272a"
                />


                <XAxis
                  dataKey="date"
                  stroke="#a1a1aa"
                />


                <YAxis
                  stroke="#a1a1aa"
                />


                <Tooltip />


                <Line
                  type="monotone"
                  dataKey="steps"
                  stroke="#22c55e"
                  strokeWidth={4}
                  dot={{
                    r: 4
                  }}
                  name="Steps"
                />


                <Line
                  type="monotone"
                  dataKey="goal"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  strokeDasharray="6 6"
                  dot={false}
                  name="Goal"
                />

              </LineChart>

            </ResponsiveContainer>

          ) : (

            <div className="h-[350px] flex items-center justify-center bg-black rounded-2xl border border-zinc-800">

              <div className="text-center">

                <Footprints
                  size={48}
                  className="text-zinc-700 mx-auto mb-4"
                />

                <p className="text-zinc-400 text-lg">

                  No step history available yet.

                </p>

                <p className="text-zinc-600 mt-2">

                  Start tracking your daily steps to see the trend.

                </p>

              </div>

            </div>

          )}

        </div>

      </section>


      {/* ========================================================
          EXTRA CHARTS
      ======================================================== */}

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-8 px-6 mb-14">


        {/* WEEKLY */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-8">

            <Activity
              size={36}
              className="text-purple-400"
            />

            <h2 className="text-3xl font-bold text-green-400">

              Weekly Performance

            </h2>

          </div>


          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <BarChart
              data={weeklyData}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#27272a"
              />


              <XAxis
                dataKey="date"
                stroke="#a1a1aa"
              />


              <YAxis
                stroke="#a1a1aa"
              />


              <Tooltip />


              <Bar
                dataKey="workouts"
                fill="#a855f7"
                radius={[
                  10,
                  10,
                  0,
                  0
                ]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>


        {/* PIE */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-8">

            <HeartPulse
              size={36}
              className="text-pink-400"
            />

            <h2 className="text-3xl font-bold text-green-400">

              Fitness Distribution

            </h2>

          </div>


          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <PieChart>

              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={110}
                dataKey="value"
              >

                {pieData.map(
                  (
                    entry,
                    index
                  ) => (

                    <Cell
                      key={
                        `cell-${index}`
                      }
                      fill={
                        COLORS[
                          index %
                          COLORS.length
                        ]
                      }
                    />

                  )
                )}

              </Pie>


              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </section>


      {/* ========================================================
          AI INSIGHTS
      ======================================================== */}

      <section className="px-6 mb-14">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-8">

            <Brain
              size={40}
              className="text-green-400"
            />

            <h2 className="text-4xl font-bold text-green-400">

              AI Insights

            </h2>

          </div>


          <div className="space-y-5">

            {aiInsights.map(
              (
                insight,
                index
              ) => (

                <div
                  key={index}
                  className="bg-black border border-zinc-800 rounded-2xl p-5 text-zinc-300 text-lg"
                >

                  {insight}

                </div>

              )
            )}

          </div>

        </div>

      </section>


      {/* ========================================================
          OVERALL FITNESS
      ======================================================== */}

      <section className="px-6 pb-20">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex justify-between mb-5">

            <h2 className="text-3xl font-bold text-green-400">

              Overall Fitness Level

            </h2>


            <span className="text-3xl font-black text-white">

              {stats.progress}%

            </span>

          </div>


          <div className="w-full h-6 bg-black rounded-full overflow-hidden">

            <div
              className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500 rounded-full transition-all duration-700"
              style={{
                width:
                  `${stats.progress}%`
              }}
            ></div>

          </div>

        </div>

      </section>


    </div>

  )

}


export default Analytics