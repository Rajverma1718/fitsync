import { useEffect, useState } from "react"

import {
  addSleep,
  getSleep,
  deleteSleep
} from "../api/sleepApi"

import {
  Moon,
  Clock3,
  Activity,
  Trash2,
  PlusCircle,
  BedDouble
} from "lucide-react"

function SleepTracker() {

  const [formData, setFormData] = useState({

    hours: "",

    quality: ""
  })

  const [sleepLogs, setSleepLogs] = useState([])

  // FETCH
  const fetchSleep = async () => {

    try {

      const data = await getSleep()

      setSleepLogs(data || [])

      // DAILY PROGRESS SAVE
      localStorage.setItem(
        "sleepRecords",
        JSON.stringify(data || [])
      )

    }

    catch (error) {

      console.log(error)
    }
  }

  useEffect(() => {

    fetchSleep()

  }, [])

  // HANDLE INPUT
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value
    })
  }

  // RECOVERY STATUS
  const getRecovery = (hours) => {

    if (hours >= 7 && hours <= 9) {

      return {
        text: "Excellent",
        color: "text-green-400"
      }
    }

    if (hours >= 6) {

      return {
        text: "Good",
        color: "text-yellow-400"
      }
    }

    if (hours > 9) {

      return {
        text: "Oversleep",
        color: "text-orange-400"
      }
    }

    return {
      text: "Poor",
      color: "text-red-400"
    }
  }

  // ADD
  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await addSleep({

        ...formData,

        date:
          new Date().toLocaleDateString()
      })

      setFormData({

        hours: "",

        quality: ""
      })

      fetchSleep()

    }

    catch (error) {

      console.log(error)
    }
  }

  // DELETE
  const handleDelete = async (id) => {

    try {

      await deleteSleep(id)

      fetchSleep()
    }

    catch (error) {

      console.log(error)
    }
  }

  // TOTAL
  const totalSleep =
    sleepLogs.reduce(
      (acc, item) =>
        acc +
        Number(item.hours || 0),
      0
    )

  // AVERAGE
  const averageSleep =
    sleepLogs.length > 0
      ? (
          totalSleep /
          sleepLogs.length
        ).toFixed(1)
      : 0

  const recovery =
    getRecovery(
      Number(averageSleep)
    )

  return (

    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}
      <div className="text-center mb-14">

        <div className="flex justify-center mb-5">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full shadow-[0_0_30px_rgba(34,197,94,0.3)]">

            <Moon
              size={50}
              className="text-green-400"
            />

          </div>

        </div>

        <h1 className="text-6xl font-extrabold text-green-400 mb-4">

          Sleep Tracker

        </h1>

        <p className="text-zinc-400 text-xl max-w-3xl mx-auto">

          Track your sleep recovery,
          quality and daily rest cycle.

        </p>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

        {/* TOTAL */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <Clock3
            size={42}
            className="mx-auto mb-4 text-cyan-400"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {totalSleep.toFixed(1)}h

          </h2>

          <p className="text-zinc-400 mt-2">

            Total Sleep

          </p>

        </div>

        {/* ENTRIES */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <BedDouble
            size={42}
            className="mx-auto mb-4 text-purple-400"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {sleepLogs.length}

          </h2>

          <p className="text-zinc-400 mt-2">

            Sleep Entries

          </p>

        </div>

        {/* RECOVERY */}
        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <Activity
            size={42}
            className={`mx-auto mb-4 ${recovery.color}`}
          />

          <h2 className={`text-5xl font-bold ${recovery.color}`}>

            {recovery.text}

          </h2>

          <p className="text-zinc-400 mt-2">

            Avg Sleep:
            {" "}
            {averageSleep}h

          </p>

        </div>

      </div>

      {/* MAIN */}
      <div className="grid lg:grid-cols-2 gap-8">

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 space-y-6"
        >

          <h2 className="text-4xl font-bold text-green-400 mb-4">

            Add Sleep

          </h2>

          {/* HOURS */}
          <div>

            <label className="block text-zinc-300 mb-2">

              Sleep Hours

            </label>

            <input
              type="number"
              step="0.1"
              name="hours"
              placeholder="7.5"
              value={formData.hours}
              onChange={handleChange}
              className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              required
            />

          </div>

          {/* QUALITY */}
          <div>

            <label className="block text-zinc-300 mb-2">

              Sleep Quality

            </label>

            <input
              type="text"
              name="quality"
              placeholder="Good / Excellent"
              value={formData.quality}
              onChange={handleChange}
              className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              required
            />

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 py-4 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 transition"
          >

            <PlusCircle size={24} />

            Add Sleep

          </button>

        </form>

        {/* HISTORY */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <h2 className="text-4xl font-bold text-green-400 mb-8">

            Sleep History

          </h2>

          <div className="space-y-5 max-h-[700px] overflow-y-auto pr-2">

            {sleepLogs.length === 0 ? (

              <div className="text-center text-zinc-500 py-16">

                No sleep records found.

              </div>

            ) : (

              sleepLogs.map((sleep) => {

                const status =
                  getRecovery(
                    Number(sleep.hours)
                  )

                return (

                  <div
                    key={sleep._id}
                    className="bg-black border border-zinc-800 rounded-3xl p-5 flex justify-between items-start"
                  >

                    <div>

                      <h2 className="text-3xl font-bold text-green-400 mb-2">

                        {sleep.hours} Hours

                      </h2>

                      <p className="text-zinc-300">

                        Quality:
                        {" "}
                        {sleep.quality}

                      </p>

                      <p className={`${status.color} mt-2 font-semibold`}>

                        {status.text}

                      </p>

                      <p className="text-zinc-600 text-sm mt-2">

                        {sleep.date}

                      </p>

                    </div>

                    <button
                      onClick={() =>
                        handleDelete(
                          sleep._id
                        )
                      }
                      className="bg-red-500 hover:bg-red-600 p-3 rounded-2xl transition"
                    >

                      <Trash2 size={18} />

                    </button>

                  </div>
                )
              })

            )}

          </div>

        </div>

      </div>

    </div>
  )
}

export default SleepTracker