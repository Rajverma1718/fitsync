import { useState } from "react"

function CaloriesTracker() {

  const [calories, setCalories] = useState(0)

  return (
    <div className="px-10 py-24">

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Calories Tracker
      </h1>

      <div className="max-w-2xl mx-auto bg-white/10 border border-white/10 p-10 rounded-3xl text-center">

        <h2 className="text-7xl font-bold text-green-400">
          {calories}
        </h2>

        <p className="text-gray-400 text-xl mt-4">
          Calories Burned
        </p>

        <div className="flex justify-center gap-6 mt-10">

          <button
            onClick={() => setCalories(calories + 100)}
            className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-2xl text-xl"
          >
            +100
          </button>

          <button
            onClick={() => setCalories(0)}
            className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-2xl text-xl"
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  )
}

export default CaloriesTracker