import { useState } from "react"

function MoodTracker() {

  const [mood, setMood] = useState("😊")

  return (
    <div className="px-10 py-24">

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Mood Tracker
      </h1>

      <div className="max-w-2xl mx-auto bg-white/10 border border-white/10 p-10 rounded-3xl backdrop-blur-xl shadow-[0_0_40px_rgba(34,197,94,0.15)] text-center">

        <h2 className="text-8xl mb-8">
          {mood}
        </h2>

        <p className="text-gray-400 text-xl mb-10">
          How are you feeling today?
        </p>

        <div className="flex justify-center gap-6 flex-wrap">

          <button
            onClick={() => setMood("😄")}
            className="bg-green-500 hover:bg-green-600 px-6 py-4 rounded-2xl text-3xl"
          >
            😄
          </button>

          <button
            onClick={() => setMood("😊")}
            className="bg-yellow-500 hover:bg-yellow-600 px-6 py-4 rounded-2xl text-3xl"
          >
            😊
          </button>

          <button
            onClick={() => setMood("😴")}
            className="bg-blue-500 hover:bg-blue-600 px-6 py-4 rounded-2xl text-3xl"
          >
            😴
          </button>

          <button
            onClick={() => setMood("😢")}
            className="bg-red-500 hover:bg-red-600 px-6 py-4 rounded-2xl text-3xl"
          >
            😢
          </button>

        </div>

      </div>

    </div>
  )
}

export default MoodTracker