import { useState } from "react"

function GoalPlanner() {

  const [goal, setGoal] = useState("")
  const [goals, setGoals] = useState([])

  const addGoal = () => {

    if (goal.trim() !== "") {

      setGoals([...goals, goal])

      setGoal("")
    }
  }

  return (
    <div className="px-10 py-24">

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Goal Planner
      </h1>

      <div className="max-w-3xl mx-auto bg-white/10 border border-white/10 p-10 rounded-3xl">

        <div className="flex gap-4">

          <input
            type="text"
            placeholder="Enter Goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="flex-1 bg-black/40 border border-gray-700 p-5 rounded-2xl outline-none"
          />

          <button
            onClick={addGoal}
            className="bg-green-500 hover:bg-green-600 px-8 rounded-2xl"
          >
            Add
          </button>

        </div>

        <div className="mt-10 space-y-4">

          {goals.map((item, index) => (
            <div
              key={index}
              className="bg-black/30 border border-gray-700 p-5 rounded-2xl"
            >

              🎯 {item}

            </div>
          ))}

        </div>

      </div>

    </div>
  )
}

export default GoalPlanner