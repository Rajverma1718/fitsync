function ExerciseLibrary() {

  const workoutDays = [

    {
      day: "Monday",
      focus: "Chest + Triceps",
      color: "from-pink-500/20 to-red-500/10",
      exercises: [
        "Bench Press",
        "Incline Dumbbell Press",
        "Push-ups",
        "Chest Fly",
        "Dips",
        "Tricep Pushdown",
        "Overhead Extension"
      ]
    },

    {
      day: "Tuesday",
      focus: "Back + Biceps",
      color: "from-blue-500/20 to-cyan-500/10",
      exercises: [
        "Pull-ups",
        "Lat Pulldown",
        "Barbell Rows",
        "Deadlifts",
        "Seated Rows",
        "Barbell Curl",
        "Hammer Curl"
      ]
    },

    {
      day: "Wednesday",
      focus: "Shoulders + Abs",
      color: "from-yellow-500/20 to-orange-500/10",
      exercises: [
        "Shoulder Press",
        "Lateral Raises",
        "Front Raises",
        "Rear Delt Fly",
        "Shrugs",
        "Crunches",
        "Leg Raises",
        "Planks"
      ]
    },

    {
      day: "Thursday",
      focus: "Legs",
      color: "from-green-500/20 to-emerald-500/10",
      exercises: [
        "Squats",
        "Leg Press",
        "Walking Lunges",
        "Romanian Deadlift",
        "Calf Raises",
        "Leg Curl",
        "Leg Extension"
      ]
    },

    {
      day: "Friday",
      focus: "Arms + Core",
      color: "from-purple-500/20 to-pink-500/10",
      exercises: [
        "Hammer Curls",
        "Preacher Curl",
        "Skull Crushers",
        "Cable Curl",
        "Russian Twists",
        "Mountain Climbers",
        "Planks"
      ]
    },

    {
      day: "Saturday",
      focus: "Full Body / Cardio",
      color: "from-cyan-500/20 to-blue-500/10",
      exercises: [
        "Burpees",
        "Battle Ropes",
        "Jump Rope",
        "Push-ups",
        "Jump Squats",
        "HIIT Running",
        "Cycling"
      ]
    },

    {
      day: "Sunday",
      focus: "Recovery",
      color: "from-zinc-500/20 to-zinc-700/10",
      exercises: [
        "Stretching",
        "Yoga",
        "Foam Rolling",
        "Meditation",
        "Walking"
      ]
    }

  ]

  return (

    <div className="bg-gradient-to-br from-zinc-900 via-black to-zinc-900 rounded-[35px] p-4 sm:p-6 lg:p-10 border border-zinc-800 shadow-[0_0_80px_rgba(34,197,94,0.08)] overflow-hidden">

      {/* HEADER */}
      <div className="text-center mb-16">

        <div className="inline-block px-6 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold tracking-widest uppercase mb-6">

          AI Training System

        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 mb-6">

          Professional Exercise Library

        </h1>

        <p className="text-zinc-400 text-lg sm:text-xl max-w-4xl mx-auto leading-relaxed">

          Scientifically designed workout routines
          for muscle growth, fat loss, strength
          building and athletic performance.

        </p>

      </div>

      {/* WORKOUT DAYS */}
      <div className="space-y-8">

        {workoutDays.map((item, index) => (

          <div
            key={index}
            className={`relative overflow-hidden rounded-[30px] border border-zinc-800 bg-gradient-to-r ${item.color} backdrop-blur-xl hover:scale-[1.01] transition duration-500 shadow-xl`}
          >

            {/* GLOW */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_rgba(34,197,94,0.25),_transparent_40%)]"></div>

            <div className="relative z-10 p-6 lg:p-8">

              {/* TOP */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

                <div>

                  <h2 className="text-3xl lg:text-4xl font-black text-white mb-2">

                    {item.day}

                  </h2>

                  <p className="text-green-400 text-xl lg:text-2xl font-bold">

                    {item.focus}

                  </p>

                </div>

                <div className="px-5 py-3 rounded-2xl bg-black/40 border border-white/10 text-zinc-300 font-semibold w-fit">

                  {item.exercises.length} Exercises

                </div>

              </div>

              {/* EXERCISE TAGS */}
              <div className="flex flex-wrap gap-4">

                {item.exercises.map((exercise, i) => (

                  <div
                    key={i}
                    className="group px-5 py-3 rounded-2xl bg-black/60 border border-zinc-700 hover:border-green-400 hover:bg-black transition-all duration-300 cursor-pointer"
                  >

                    <span className="text-zinc-200 group-hover:text-green-400 font-medium text-sm sm:text-base transition">

                      {exercise}

                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default ExerciseLibrary