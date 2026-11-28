import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import {
  getDailyData,
  getTodayData
} from "../utils/dailyStorage"

import {
  Dumbbell,
  Droplets,
  Flame,
  Moon,
  Activity,
  Trophy,
  CalendarDays
} from "lucide-react"

function DailyProgress() {

  const [stats, setStats] = useState({

    workouts: 0,

    calories: 0,

    water: 0,

    sleep: 0
  })

  const [history, setHistory] =
    useState([])

  useEffect(() => {

    const loadData = () => {

      // TODAY DATA
      const todayData =
        getTodayData()

      setStats({

        workouts:
          todayData.workouts || 0,

        calories:
          todayData.calories || 0,

        water:
          todayData.water || 0,

        sleep:
          todayData.sleep || 0
      })

      // HISTORY
      const allData =
        getDailyData()

      const sortedData =
        [...allData].reverse()

      setHistory(sortedData)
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

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/5 rounded-full blur-3xl"></div>

        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HEADER */}
      <div className="pt-32 pb-16 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full">

            <Activity
              size={55}
              className="text-green-400"
            />

          </div>

        </div>

        <h1 className="text-6xl font-extrabold text-green-400 mb-6">

          Daily Progress

        </h1>

        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto leading-relaxed">

          Track your complete daily
          fitness journey with live
          daily statistics and history.

        </p>

      </div>

      {/* TODAY STATS */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-6 mb-14">

        {/* WORKOUTS */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">

          <Dumbbell
            size={40}
            className="text-green-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {stats.workouts}

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Today's Workouts

          </p>

        </div>

        {/* CALORIES */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">

          <Flame
            size={40}
            className="text-orange-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {stats.calories}

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Calories Burned

          </p>

        </div>

        {/* WATER */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">

          <Droplets
            size={40}
            className="text-cyan-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {stats.water}L

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Water Intake

          </p>

        </div>

        {/* SLEEP */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center shadow-lg">

          <Moon
            size={40}
            className="text-purple-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {stats.sleep}h

          </h2>

          <p className="text-zinc-400 mt-2 text-lg">

            Sleep Recovery

          </p>

        </div>

      </section>

      {/* HISTORY */}
      <section className="px-6 pb-20">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 shadow-xl">

          <div className="flex items-center gap-4 mb-10">

            <div className="bg-green-500/10 p-4 rounded-2xl">

              <CalendarDays
                size={32}
                className="text-green-400"
              />

            </div>

            <div>

              <h2 className="text-4xl font-bold text-green-400">

                Daily History

              </h2>

              <p className="text-zinc-400">

                Previous saved fitness data

              </p>

            </div>

          </div>

          {history.length === 0 ? (

            <div className="text-center text-zinc-500 py-20 text-xl">

              No history available.

            </div>

          ) : (

            <div className="space-y-6 max-h-[700px] overflow-y-auto pr-2">

              {history.map(
                (item, index) => (

                  <div
                    key={index}
                    className="bg-black border border-zinc-800 rounded-3xl p-6"
                  >

                    {/* DATE */}
                    <div className="flex justify-between items-center mb-6">

                      <h3 className="text-2xl font-bold text-green-400">

                        {item.date}

                      </h3>

                    </div>

                    {/* DATA */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

                      <div className="bg-zinc-900 rounded-2xl p-4 text-center">

                        <Dumbbell
                          size={26}
                          className="text-green-400 mx-auto mb-2"
                        />

                        <h4 className="text-2xl font-bold text-white">

                          {item.workouts}

                        </h4>

                        <p className="text-zinc-500">

                          Workouts

                        </p>

                      </div>

                      <div className="bg-zinc-900 rounded-2xl p-4 text-center">

                        <Flame
                          size={26}
                          className="text-orange-400 mx-auto mb-2"
                        />

                        <h4 className="text-2xl font-bold text-white">

                          {item.calories}

                        </h4>

                        <p className="text-zinc-500">

                          Calories

                        </p>

                      </div>

                      <div className="bg-zinc-900 rounded-2xl p-4 text-center">

                        <Droplets
                          size={26}
                          className="text-cyan-400 mx-auto mb-2"
                        />

                        <h4 className="text-2xl font-bold text-white">

                          {item.water}L

                        </h4>

                        <p className="text-zinc-500">

                          Water

                        </p>

                      </div>

                      <div className="bg-zinc-900 rounded-2xl p-4 text-center">

                        <Moon
                          size={26}
                          className="text-purple-400 mx-auto mb-2"
                        />

                        <h4 className="text-2xl font-bold text-white">

                          {item.sleep}h

                        </h4>

                        <p className="text-zinc-500">

                          Sleep

                        </p>

                      </div>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </div>

      </section>

    </div>
  )
}

export default DailyProgress