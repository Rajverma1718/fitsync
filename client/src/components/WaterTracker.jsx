import {
  useEffect,
  useState
} from "react"

import {
  addWater as addWaterLocal,
  getTodayData
} from "../utils/dailyStorage"

import {
  getWater as getWaterAPI,
  deleteWater as deleteWaterAPI,
  addWater as addWaterAPI
} from "../api/waterApi"

import {
  Droplets,
  Plus,
  Minus,
  Save,
  Loader2
} from "lucide-react"


function WaterTracker({
  water,
  setWater
}) {

  const goal = 4

  const [saving, setSaving] =
    useState(false)

  const [saved, setSaved] =
    useState(false)


  // =========================
  // CHECK IF RECORD IS TODAY
  // =========================
  const isToday = (dateValue) => {

    if (!dateValue) {
      return false
    }

    const date =
      new Date(dateValue)

    const today =
      new Date()

    return (
      date.getFullYear() ===
        today.getFullYear() &&

      date.getMonth() ===
        today.getMonth() &&

      date.getDate() ===
        today.getDate()
    )
  }


  // =========================
  // LOAD TODAY WATER
  // =========================
  useEffect(() => {

    let mounted = true

    const loadWater = async () => {

      try {

        const response =
          await getWaterAPI()

        const records =
          Array.isArray(response)
            ? response
            : response?.water ||
              response?.data ||
              []

        const todayWater =
          records
            .filter(record =>
              isToday(
                record.date ||
                record.createdAt
              )
            )
            .reduce(
              (total, record) =>
                total +
                Number(
                  record.amount || 0
                ),
              0
            )

        if (mounted) {

          setWater(
            Number(
              todayWater.toFixed(2)
            )
          )

        }

      } catch (error) {

        console.log(
          "Water API Load Error:",
          error
        )

        // FALLBACK TO LOCAL STORAGE
        const todayData =
          getTodayData()

        if (mounted) {

          setWater(
            Number(
              todayData.water || 0
            )
          )

        }

      }

    }

    loadWater()

    return () => {
      mounted = false
    }

  }, [setWater])


  // =========================
  // LIVE LOCAL UPDATE
  // =========================
  useEffect(() => {

    localStorage.setItem(
      "waterIntake",
      water
    )

    window.dispatchEvent(
      new Event("storage")
    )

  }, [water])


  // =========================
  // PROGRESS
  // =========================
  const percentage =
    Math.min(
      Math.max(
        (water / goal) * 100,
        0
      ),
      100
    )


  // =========================
  // ADD WATER
  // =========================
  const handleAddWater = () => {

    const newWater =
      Number(
        (
          Number(water) +
          0.25
        ).toFixed(2)
      )

    setWater(newWater)

    // Keep existing dailyStorage
    addWaterLocal(0.25)

    setSaved(false)

  }


  // =========================
  // REMOVE WATER
  // =========================
  const handleRemoveWater = () => {

    if (water <= 0) {
      return
    }

    const newWater =
      Math.max(
        Number(
          (
            Number(water) -
            0.25
          ).toFixed(2)
        ),
        0
      )

    setWater(newWater)

    // Keep existing dailyStorage
    addWaterLocal(-0.25)

    setSaved(false)

  }


  // =========================
  // SAVE WATER TO DATABASE
  // =========================
  const handleSaveWater = async () => {

    if (saving) {
      return
    }

    setSaving(true)
    setSaved(false)

    try {

      // GET EXISTING WATER RECORDS
      const response =
        await getWaterAPI()

      const records =
        Array.isArray(response)
          ? response
          : response?.water ||
            response?.data ||
            []


      // FIND TODAY'S RECORDS
      const todayRecords =
        records.filter(record =>
          isToday(
            record.date ||
            record.createdAt
          )
        )


      // DELETE TODAY'S OLD RECORDS
      // SO RE-SAVING DOES NOT CREATE DUPLICATES
      for (const record of todayRecords) {

        const recordId =
          record._id ||
          record.id

        if (recordId) {

          await deleteWaterAPI(
            recordId
          )

        }

      }


      // SAVE TODAY'S FINAL TOTAL
      if (Number(water) > 0) {

        await addWaterAPI({
          amount: Number(water),
          date: new Date().toISOString()
        })

      }


      setSaved(true)

      alert(
        "Water Intake Saved Successfully 💧"
      )

    } catch (error) {

      console.log(
        "Water Save Error:",
        error
      )

      alert(
        error?.response?.data?.message ||
        "Unable to save water intake"
      )

    } finally {

      setSaving(false)

    }

  }


  return (

    <div className="text-white">

      {/* HEADER */}
      <div className="flex items-center gap-4 mb-10">

        <div className="bg-cyan-500/10 p-4 rounded-2xl">

          <Droplets
            size={35}
            className="text-cyan-400"
          />

        </div>

        <div>

          <h1 className="text-4xl font-bold text-cyan-400">

            Water Intake Tracker

          </h1>

          <p className="text-zinc-400 mt-1">

            Stay hydrated and hit
            your daily goal

          </p>

        </div>

      </div>


      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">


        {/* CURRENT */}
        <div className="bg-zinc-900 border border-cyan-500/20 rounded-3xl p-8 text-center shadow-lg">

          <h2 className="text-5xl font-bold text-cyan-400">

            {Number(water).toFixed(2)}L

          </h2>

          <p className="text-zinc-400 mt-3 text-lg">

            Current Intake

          </p>

        </div>


        {/* GOAL */}
        <div className="bg-zinc-900 border border-cyan-500/20 rounded-3xl p-8 text-center shadow-lg">

          <h2 className="text-5xl font-bold text-cyan-400">

            {goal}L

          </h2>

          <p className="text-zinc-400 mt-3 text-lg">

            Daily Goal

          </p>

        </div>


        {/* PROGRESS */}
        <div className="bg-zinc-900 border border-cyan-500/20 rounded-3xl p-8 text-center shadow-lg">

          <h2 className="text-5xl font-bold text-cyan-400">

            {Math.round(
              percentage
            )}
            %

          </h2>

          <p className="text-zinc-400 mt-3 text-lg">

            Goal Completed

          </p>

        </div>

      </div>


      {/* PROGRESS BAR */}
      <div className="bg-zinc-900 border border-cyan-500/20 rounded-3xl p-8 shadow-2xl mb-10">

        <div className="flex justify-between mb-4">

          <span className="text-xl text-zinc-300">

            Hydration Progress

          </span>

          <span className="text-cyan-400 font-bold text-xl">

            {Math.round(
              percentage
            )}
            %

          </span>

        </div>


        <div className="w-full h-6 bg-black rounded-full overflow-hidden">

          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-full transition-all duration-500"
            style={{
              width:
                `${percentage}%`
            }}
          ></div>

        </div>

      </div>


      {/* CONTROLS */}
      <div className="flex flex-col md:flex-row gap-6">


        {/* ADD */}
        <button
          onClick={handleAddWater}
          disabled={saving}
          className="flex-1 bg-cyan-500 hover:bg-cyan-600 rounded-3xl py-5 text-2xl font-bold flex items-center justify-center gap-3 transition hover:scale-105 disabled:opacity-50"
        >

          <Plus size={30} />

          Add 250ml

        </button>


        {/* REMOVE */}
        <button
          onClick={handleRemoveWater}
          disabled={saving}
          className="flex-1 bg-red-500 hover:bg-red-600 rounded-3xl py-5 text-2xl font-bold flex items-center justify-center gap-3 transition hover:scale-105 disabled:opacity-50"
        >

          <Minus size={30} />

          Remove 250ml

        </button>

      </div>


      {/* SAVE BUTTON */}
      <button
        onClick={handleSaveWater}
        disabled={saving}
        className="w-full mt-6 bg-green-500 hover:bg-green-600 rounded-3xl py-5 text-2xl font-bold flex items-center justify-center gap-3 transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
      >

        {saving ? (

          <>
            <Loader2
              size={30}
              className="animate-spin"
            />

            Saving...

          </>

        ) : saved ? (

          <>
            <Save size={30} />

            Saved ✓

          </>

        ) : (

          <>
            <Save size={30} />

            Save Water Intake

          </>

        )}

      </button>


    </div>

  )
}

export default WaterTracker