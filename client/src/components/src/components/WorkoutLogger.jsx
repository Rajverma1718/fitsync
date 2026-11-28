import { useState } from "react"

function WorkoutLogger() {

  const [workout, setWorkout] = useState("")
  const [workouts, setWorkouts] = useState([])

  const addWorkout = () => {

    if (workout.trim() !== "") {

      setWorkouts([...workouts, workout])

      setWorkout("")
    }
  }

  return (
    <div className="px-10 py-24">

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Workout Logger
      </h1>

      <div className="max-w-3xl mx-auto bg-white/10 border border-white/10 p-10 rounded-3xl backdrop-blur-xl shadow-[0_0_40px_rgba(34,197,94,0.15)]">

        <div className="flex gap-4">

          <input
            type="text"
            placeholder="Enter Workout"
            value={workout}
            onChange={(e) => setWorkout(e.target.value)}
            className="flex-1 bg-black/40 border border-gray-700 p-5 rounded-2xl outline-none text-lg"
          />

          <button
            onClick={addWorkout}
            className="bg-green-500 hover:bg-green-600 transition-all px-8 rounded-2xl text-xl"
          >
            Add
          </button>

        </div>

        <div className="mt-10 space-y-4">

          {workouts.map((item, index) => (
            <div
              key={index}
              className="bg-black/30 border border-gray-700 p-5 rounded-2xl text-lg"
            >

              {item}

            </div>
          ))}

        </div>

      </div>

    </div>
  )
}

export default WorkoutLogger