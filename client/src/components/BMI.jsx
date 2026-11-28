import { useEffect, useState } from "react"

import {
  addBMI,
  getBMI,
  deleteBMI
} from "../api/bmiApi"

import {
  Activity,
  Weight,
  Ruler,
  Trash2,
  HeartPulse
} from "lucide-react"

function BMI() {

  const [formData, setFormData] = useState({
    height: "",
    weight: ""
  })

  const [bmiLogs, setBmiLogs] = useState([])

  // ============================================================
  // FETCH BMI
  // ============================================================

  const fetchBMI = async () => {

    try {

      const data = await getBMI()

      /*
        Backend returns:

        {
          success: true,
          count: ...,
          bmi: [...]
        }

        Therefore we need data.bmi,
        not the complete response object.
      */

      setBmiLogs(
        Array.isArray(data)
          ? data
          : data?.bmi || []
      )

    }

    catch (error) {

      console.log(
        "Fetch BMI Error:",
        error
      )

      setBmiLogs([])

    }

  }


  // ============================================================
  // LOAD BMI ON PAGE LOAD
  // ============================================================

  useEffect(() => {

    fetchBMI()

  }, [])


  // ============================================================
  // HANDLE INPUT
  // ============================================================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    })

  }


  // ============================================================
  // ADD BMI
  // ============================================================

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await addBMI(formData)

      setFormData({

        height: "",

        weight: ""

      })

      await fetchBMI()

    }

    catch (error) {

      console.log(
        "Add BMI Error:",
        error
      )

    }

  }


  // ============================================================
  // DELETE BMI
  // ============================================================

  const handleDelete = async (id) => {

    try {

      await deleteBMI(id)

      await fetchBMI()

    }

    catch (error) {

      console.log(
        "Delete BMI Error:",
        error
      )

    }

  }


  // ============================================================
  // UI
  // ============================================================

  return (

    <div className="text-white">

      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="flex items-center gap-4 mb-10">

        <div className="bg-green-500/10 p-4 rounded-2xl animate-pulse">

          <Activity
            size={35}
            className="text-green-400"
          />

        </div>

        <div>

          <h1 className="text-4xl font-bold text-green-400">

            BMI Calculator

          </h1>

          <p className="text-zinc-400 mt-1">

            Track and calculate your body mass index

          </p>

        </div>

      </div>


      {/* ======================================================
          FORM
      ====================================================== */}

      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900/90 border border-green-500/20 rounded-3xl p-8 shadow-2xl backdrop-blur-lg space-y-6"
      >

        {/* HEIGHT */}

        <div>

          <label className="text-zinc-300 block mb-2 text-lg">

            Height (cm)

          </label>

          <div className="relative">

            <Ruler
              size={22}
              className="absolute left-4 top-4 text-green-400"
            />

            <input
              type="number"
              name="height"
              placeholder="170"
              value={formData.height}
              onChange={handleChange}
              className="w-full pl-14 p-4 rounded-2xl bg-black border border-zinc-700 focus:border-green-400 outline-none text-lg transition"
              required
              min="1"
              step="0.1"
            />

          </div>

        </div>


        {/* WEIGHT */}

        <div>

          <label className="text-zinc-300 block mb-2 text-lg">

            Weight (kg)

          </label>

          <div className="relative">

            <Weight
              size={22}
              className="absolute left-4 top-4 text-green-400"
            />

            <input
              type="number"
              name="weight"
              placeholder="66"
              value={formData.weight}
              onChange={handleChange}
              className="w-full pl-14 p-4 rounded-2xl bg-black border border-zinc-700 focus:border-green-400 outline-none text-lg transition"
              required
              min="1"
              step="0.1"
            />

          </div>

        </div>


        {/* BUTTON */}

        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 py-4 rounded-2xl font-bold text-xl transition hover:scale-[1.02]"
        >

          Calculate BMI

        </button>

      </form>


      {/* ======================================================
          BMI HISTORY
      ====================================================== */}

      <div className="mt-12">

        <h2 className="text-3xl font-bold text-green-400 mb-8">

          BMI History

        </h2>


        {bmiLogs.length === 0 ? (

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center text-zinc-500 text-xl">

            No BMI records found.

          </div>

        ) : (

          <div className="space-y-6">

            {bmiLogs.map((bmi) => (

              <div
                key={bmi._id}
                className="bg-zinc-900/90 border border-green-500/20 rounded-3xl p-6 shadow-xl hover:shadow-green-500/10 transition duration-300"
              >

                <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">

                  {/* LEFT */}

                  <div>

                    <div className="flex items-center gap-3 mb-4">

                      <HeartPulse
                        size={30}
                        className="text-green-400 animate-pulse"
                      />

                      <h2 className="text-4xl font-bold text-green-400">

                        BMI: {bmi.bmi}

                      </h2>

                    </div>


                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-zinc-300 text-lg">

                      <p>

                        📏 {bmi.height} cm

                      </p>

                      <p>

                        ⚖️ {bmi.weight} kg

                      </p>

                      <p>

                        🧠 {bmi.category}

                      </p>

                    </div>

                  </div>


                  {/* DELETE */}

                  <button
                    onClick={() =>
                      handleDelete(bmi._id)
                    }
                    className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 transition hover:scale-105"
                  >

                    <Trash2 size={20} />

                    Delete

                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  )

}

export default BMI