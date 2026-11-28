import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import {
  Moon,
  Clock3,
  BedDouble,
  Activity,
  Trash2
} from "lucide-react"

import {
  addSleepStats
} from "../utils/dailyStorage"

import {
  addSleep,
  getSleep,
  deleteSleep as deleteSleepAPI
} from "../api/sleepApi"


function Sleep() {

  // ==========================================================
  // CURRENT USER
  // ==========================================================

  const currentUser =
    JSON.parse(
      localStorage.getItem("user")
    )


  // ==========================================================
  // VALID USER CHECK
  // ==========================================================

  const validEmail =
    currentUser?.email &&
    currentUser.email !== "undefined" &&
    currentUser.email !== "null"


  // ==========================================================
  // UNIQUE LOCAL STORAGE KEY
  // ==========================================================

  const sleepStorageKey =
    validEmail
      ? `sleepLogs_${currentUser.email}`
      : "sleepLogs_guest"


  // ==========================================================
  // STATES
  // ==========================================================

  const [sleepLogs, setSleepLogs] =
    useState([])


  const [sleepTime, setSleepTime] =
    useState("")


  const [wakeTime, setWakeTime] =
    useState("")


  const [loading, setLoading] =
    useState(true)


  const [saving, setSaving] =
    useState(false)


  const [error, setError] =
    useState("")


  // ==========================================================
  // LOAD SLEEP DATA
  // ==========================================================

  useEffect(() => {

    const loadSleepData = async () => {

      try {

        setLoading(true)

        setError("")


        // ====================================================
        // FIRST TRY BACKEND
        // ====================================================

        const response =
          await getSleep()


        const backendSleep =
          Array.isArray(response)
            ? response
            : Array.isArray(response?.sleep)
              ? response.sleep
              : Array.isArray(response?.data)
                ? response.data
                : []


        // ====================================================
        // CONVERT BACKEND DATA TO UI FORMAT
        // ====================================================

        const formattedSleep =
          backendSleep.map(
            (item) => {

              const hours =
                Number(item.hours) || 0


              let type =
                "Night Sleep"


              const date =
                item.date ||
                item.createdAt ||
                new Date().toISOString()


              return {

                id:
                  item._id ||
                  item.id ||
                  Date.now(),

                _id:
                  item._id,

                sleepTime:
                  item.sleepTime ||
                  "--",

                wakeTime:
                  item.wakeTime ||
                  "--",

                totalHours:
                  Number(
                    hours.toFixed(1)
                  ),

                type:
                  item.type ||
                  type,

                quality:
                  item.quality ||
                  "Average",

                email:
                  currentUser?.email || "",

                date:
                  date

              }

            }
          )


        // ====================================================
        // BACKEND DATA FOUND
        // ====================================================

        if (formattedSleep.length > 0) {

          setSleepLogs(
            formattedSleep
          )

          // Keep local copy synchronized.
          localStorage.setItem(
            sleepStorageKey,
            JSON.stringify(
              formattedSleep
            )
          )

          return
        }


        // ====================================================
        // BACKUP: OLD LOCAL STORAGE DATA
        // ====================================================

        const savedLogs =
          JSON.parse(
            localStorage.getItem(
              sleepStorageKey
            )
          ) || []


        setSleepLogs(
          savedLogs
        )

      }

      catch (err) {

        console.error(
          "Unable to load sleep data:",
          err
        )


        // ====================================================
        // FALLBACK TO LOCAL STORAGE
        // ====================================================

        const savedLogs =
          JSON.parse(
            localStorage.getItem(
              sleepStorageKey
            )
          ) || []


        setSleepLogs(
          savedLogs
        )


        setError(
          "Unable to load sleep data from server. Showing local data."
        )

      }

      finally {

        setLoading(false)

      }

    }


    loadSleepData()

  }, [sleepStorageKey])


  // ==========================================================
  // LOCAL STORAGE SYNC
  // ==========================================================

  useEffect(() => {

    localStorage.setItem(

      sleepStorageKey,

      JSON.stringify(
        sleepLogs
      )

    )


    // DAILY PROGRESS

    localStorage.setItem(

      `${sleepStorageKey}_records`,

      JSON.stringify(
        sleepLogs
      )

    )


    // LIVE UPDATE

    window.dispatchEvent(
      new Event("storage")
    )

  }, [
    sleepLogs,
    sleepStorageKey
  ])


  // ==========================================================
  // CALCULATE HOURS
  // ==========================================================

  const calculateSleepHours = () => {

    if (
      !sleepTime ||
      !wakeTime
    ) {

      return 0

    }


    const sleep =
      new Date(
        `2026-01-01T${sleepTime}`
      )


    let wake =
      new Date(
        `2026-01-01T${wakeTime}`
      )


    // ========================================================
    // NEXT DAY HANDLE
    // ========================================================

    if (wake <= sleep) {

      wake.setDate(
        wake.getDate() + 1
      )

    }


    const diff =
      (wake - sleep) /
      (1000 * 60 * 60)


    return Number(
      diff.toFixed(1)
    )

  }


  // ==========================================================
  // CALCULATE SLEEP QUALITY
  // ==========================================================

  const calculateSleepQuality = (
    hours
  ) => {

    if (hours >= 7 && hours <= 9) {

      return "Excellent"

    }


    if (hours >= 6) {

      return "Good"

    }


    if (hours > 9) {

      return "Oversleep"

    }


    return "Poor"

  }


  // ==========================================================
  // ADD SLEEP
  // ==========================================================

  const addSleepRecord = async () => {

    if (
      !sleepTime ||
      !wakeTime
    ) {

      return

    }


    const totalHours =
      calculateSleepHours()


    if (totalHours <= 0) {

      return

    }


    try {

      setSaving(true)

      setError("")


      // ======================================================
      // DETERMINE SLEEP QUALITY
      // ======================================================

      const quality =
        calculateSleepQuality(
          totalHours
        )


      // ======================================================
      // DETERMINE SLEEP TYPE
      // ======================================================

      const sleepHour =
        Number(
          sleepTime.split(":")[0]
        )


      let sleepType =
        "Night Sleep"


      if (
        sleepHour >= 10 &&
        sleepHour <= 18
      ) {

        sleepType =
          "Nap"

      }


      // ======================================================
      // SAVE TO BACKEND
      // ======================================================

      const response =
        await addSleep({

          hours:
            totalHours,

          quality:
            quality

        })


      // ======================================================
      // EXTRACT SAVED RECORD
      // ======================================================

      const savedSleep =
        response?.sleep ||
        response?.data ||
        response


      const newLog = {

        id:
          savedSleep?._id ||
          savedSleep?.id ||
          Date.now(),

        _id:
          savedSleep?._id,

        sleepTime,

        wakeTime,

        totalHours,

        type:
          sleepType,

        quality,

        email:
          currentUser?.email || "",

        date:
          savedSleep?.date ||
          savedSleep?.createdAt ||
          new Date().toISOString()

      }


      // ======================================================
      // DAILY STATS
      // ======================================================

      addSleepStats(
        totalHours
      )


      // ======================================================
      // UPDATE UI
      // ======================================================

      setSleepLogs(
        (previous) => [
          newLog,
          ...previous
        ]
      )


      // ======================================================
      // CLEAR FORM
      // ======================================================

      setSleepTime("")

      setWakeTime("")

    }

    catch (err) {

      console.error(
        "Save sleep error:",
        err
      )


      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to save sleep record."
      )

    }

    finally {

      setSaving(false)

    }

  }


  // ==========================================================
  // DELETE SLEEP
  // ==========================================================

  const deleteSleep = async (
    id
  ) => {

    try {

      setError("")


      // ======================================================
      // IF BACKEND RECORD, DELETE FROM SERVER
      // ======================================================

      const record =
        sleepLogs.find(
          (item) =>
            item.id === id ||
            item._id === id
        )


      if (record?._id) {

        await deleteSleepAPI(
          record._id
        )

      }


      // ======================================================
      // UPDATE LOCAL UI
      // ======================================================

      const updated =
        sleepLogs.filter(
          (item) =>
            item.id !== id &&
            item._id !== id
        )


      setSleepLogs(
        updated
      )

    }

    catch (err) {

      console.error(
        "Delete sleep error:",
        err
      )


      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to delete sleep record."
      )

    }

  }


  // ==========================================================
  // TOTAL SLEEP
  // ==========================================================

  const totalSleep =
    sleepLogs.reduce(
      (acc, item) =>
        acc +
        Number(
          item.totalHours || 0
        ),
      0
    )


  // ==========================================================
  // TODAY TOTAL
  // ==========================================================

  const today =
    new Date().toLocaleDateString()


  const todaySleep =
    sleepLogs
      .filter(
        (item) => {

          // Handle old localStorage date
          if (
            typeof item.date === "string" &&
            !item.date.includes("T")
          ) {

            return (
              item.date === today
            )

          }


          // Handle backend ISO date
          const itemDate =
            new Date(
              item.date
            )


          if (
            Number.isNaN(
              itemDate.getTime()
            )
          ) {

            return false

          }


          return (
            getLocalDateKey(
              itemDate
            ) ===
            getLocalDateKey()
          )

        }
      )
      .reduce(
        (acc, item) =>
          acc +
          Number(
            item.totalHours || 0
          ),
        0
      )


  // ==========================================================
  // UNIQUE DAYS
  // ==========================================================

  const uniqueDays = [

    ...new Set(

      sleepLogs.map(
        (item) => {

          if (
            typeof item.date === "string" &&
            !item.date.includes("T")
          ) {

            return item.date

          }


          const date =
            new Date(
              item.date
            )


          if (
            Number.isNaN(
              date.getTime()
            )
          ) {

            return null

          }


          return getLocalDateKey(
            date
          )

        }
      )

    )

  ].filter(Boolean)


  // ==========================================================
  // AVG SLEEP
  // ==========================================================

  const averageSleep =
    uniqueDays.length > 0

      ? (
          totalSleep /
          uniqueDays.length
        ).toFixed(1)

      : 0


  // ==========================================================
  // RECOVERY STATUS
  // ==========================================================

  let recovery =
    "Poor"


  let recoveryColor =
    "text-red-400"


  let recoveryBar =
    "bg-red-400"


  let recoveryWidth =
    "25%"


  if (
    averageSleep >= 7 &&
    averageSleep <= 9
  ) {

    recovery =
      "Excellent"


    recoveryColor =
      "text-green-400"


    recoveryBar =
      "bg-green-400"


    recoveryWidth =
      "100%"

  }


  else if (
    averageSleep >= 6
  ) {

    recovery =
      "Good"


    recoveryColor =
      "text-yellow-400"


    recoveryBar =
      "bg-yellow-400"


    recoveryWidth =
      "70%"

  }


  else if (
    averageSleep > 9
  ) {

    recovery =
      "Oversleep"


    recoveryColor =
      "text-orange-400"


    recoveryBar =
      "bg-orange-400"


    recoveryWidth =
      "85%"

  }


  // ==========================================================
  // LOCAL DATE KEY
  // ==========================================================

  function getLocalDateKey(
    date = new Date()
  ) {

    const year =
      date.getFullYear()


    const month =
      String(
        date.getMonth() + 1
      ).padStart(2, "0")


    const day =
      String(
        date.getDate()
      ).padStart(2, "0")


    return (
      `${year}-${month}-${day}`
    )

  }


  // ==========================================================
  // RETURN
  // ==========================================================

  return (

    <div className="min-h-screen bg-black text-white pt-24">

      {/* NAVBAR */}

      <Navbar />


      {/* HEADER */}

      <div className="pb-14 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full shadow-[0_0_30px_rgba(34,197,94,0.35)]">

            <Moon
              size={55}
              className="text-green-400"
            />

          </div>

        </div>


        <h1 className="text-6xl font-extrabold text-green-400 mb-5">

          Sleep Tracker

        </h1>


        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto">

          Track your sleep timing,
          naps and recovery quality.

        </p>

      </div>


      {/* ERROR MESSAGE */}

      {error && (

        <div className="mx-6 mb-6 bg-red-500/10 border border-red-500/30 text-red-400 rounded-2xl p-4 text-center">

          {error}

        </div>

      )}


      {/* STATS */}

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-6 mb-10">

        {/* TODAY */}

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <Clock3
            size={42}
            className="mx-auto mb-4 text-cyan-400"
          />


          <h2 className="text-5xl font-bold text-green-400">

            {todaySleep.toFixed(1)}h

          </h2>


          <p className="text-zinc-400 mt-2">

            Today Sleep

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


        {/* TOTAL */}

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <Moon
            size={42}
            className="mx-auto mb-4 text-yellow-400"
          />


          <h2 className="text-5xl font-bold text-green-400">

            {totalSleep.toFixed(1)}h

          </h2>


          <p className="text-zinc-400 mt-2">

            Total Sleep

          </p>

        </div>


        {/* RECOVERY */}

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-8 text-center">

          <Activity
            size={42}
            className={`mx-auto mb-4 ${recoveryColor}`}
          />


          <h2
            className={`text-5xl font-bold ${recoveryColor}`}
          >

            {recovery}

          </h2>


          <p className="text-zinc-400 mt-2 mb-5">

            Recovery Status

          </p>


          <div className="w-full h-4 bg-black rounded-full overflow-hidden">

            <div
              className={`h-full ${recoveryBar} transition-all duration-500`}
              style={{
                width:
                  recoveryWidth
              }}
            ></div>

          </div>


          <p className="text-zinc-500 text-sm mt-4">

            Avg Sleep:
            {" "}
            {averageSleep}h

          </p>

        </div>

      </section>


      {/* MAIN */}

      <section className="grid lg:grid-cols-2 gap-8 px-6 pb-20">

        {/* ADD FORM */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <h2 className="text-4xl font-bold text-green-400 mb-8">

            Add Sleep Record

          </h2>


          <div className="space-y-6">

            <div>

              <label className="text-zinc-300 block mb-2">

                Sleep Time

              </label>


              <input
                type="time"
                value={sleepTime}
                onChange={(e) =>
                  setSleepTime(
                    e.target.value
                  )
                }
                className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              />

            </div>


            <div>

              <label className="text-zinc-300 block mb-2">

                Wake Up Time

              </label>


              <input
                type="time"
                value={wakeTime}
                onChange={(e) =>
                  setWakeTime(
                    e.target.value
                  )
                }
                className="w-full p-4 rounded-2xl bg-black border border-zinc-700 outline-none"
              />

            </div>


            <button
              onClick={addSleepRecord}
              disabled={
                saving ||
                !sleepTime ||
                !wakeTime
              }
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-zinc-700 disabled:text-zinc-500 py-4 rounded-2xl font-bold text-xl transition"
            >

              {saving
                ? "Saving..."
                : "Save Sleep"}

            </button>

          </div>

        </div>


        {/* HISTORY */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-6">

          <h2 className="text-4xl font-bold text-green-400 mb-8">

            Sleep History

          </h2>


          <div className="space-y-5 max-h-[700px] overflow-y-auto pr-2">

            {loading ? (

              <div className="text-zinc-500 text-center py-20">

                Loading sleep data...

              </div>

            ) : sleepLogs.length === 0 ? (

              <div className="text-zinc-500 text-center py-20">

                No sleep data added.

              </div>

            ) : (

              sleepLogs.map(
                (item) => (

                  <div
                    key={
                      item.id ||
                      item._id
                    }
                    className="bg-black border border-zinc-800 rounded-3xl p-5 flex justify-between items-start"
                  >

                    <div>

                      <h3 className="text-3xl font-bold text-green-400">

                        {item.totalHours}
                        {" "}
                        Hours

                      </h3>


                      <p className="text-zinc-300 mt-2">

                        {item.sleepTime}
                        {" → "}
                        {item.wakeTime}

                      </p>


                      <p className="text-zinc-500 mt-1">

                        {item.type}

                      </p>


                      <p className="text-zinc-500 mt-1">

                        Quality:
                        {" "}
                        {item.quality ||
                          "Average"}

                      </p>


                      <p className="text-zinc-600 text-sm mt-2">

                        {item.date}

                      </p>

                    </div>


                    <button
                      onClick={() =>
                        deleteSleep(
                          item.id ||
                          item._id
                        )
                      }
                      className="bg-red-500 hover:bg-red-600 p-3 rounded-2xl transition"
                    >

                      <Trash2
                        size={20}
                      />

                    </button>

                  </div>

                )
              )

            )}

          </div>

        </div>

      </section>

    </div>

  )

}


export default Sleep