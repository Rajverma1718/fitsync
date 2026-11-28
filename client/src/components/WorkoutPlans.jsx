function WorkoutPlans() {

  const plans = [

    {
      title: "Push Pull Legs",
      goal: "Muscle Building",
      level: "Intermediate",
      days: "6 Days / Week"
    },

    {
      title: "Fat Loss Plan",
      goal: "Weight Loss",
      level: "Beginner",
      days: "5 Days / Week"
    },

    {
      title: "Strength Program",
      goal: "Power & Strength",
      level: "Advanced",
      days: "4 Days / Week"
    },

    {
      title: "Home Workout",
      goal: "No Equipment",
      level: "All Levels",
      days: "Daily"
    }

  ]

  return (

    <div className="bg-zinc-900 rounded-3xl p-4 sm:p-6 lg:p-8 border border-zinc-800 shadow-2xl overflow-hidden">

      {/* HEADER */}
      <div className="text-center mb-12">

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-green-400 mb-4">

          Workout Plans

        </h1>

        <p className="text-zinc-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">

          Choose your perfect AI-powered workout plan
          based on your fitness goals and lifestyle.

        </p>

      </div>

      {/* RESPONSIVE GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {plans.map((plan, index) => (

          <div

            key={index}

            className="group bg-black border border-green-500/20 hover:border-green-500 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(34,197,94,0.25)] overflow-hidden"

          >

            {/* TOP GLOW */}
            <div className="absolute"></div>

            {/* TITLE */}
            <h2 className="text-2xl sm:text-3xl font-bold text-green-400 mb-6 leading-tight break-words">

              {plan.title}

            </h2>

            {/* GOAL */}
            <div className="mb-5">

              <p className="text-zinc-500 text-sm uppercase tracking-wider mb-2">

                Goal

              </p>

              <p className="text-zinc-200 text-lg sm:text-xl leading-relaxed">

                {plan.goal}

              </p>

            </div>

            {/* LEVEL */}
            <div className="mb-5">

              <p className="text-zinc-500 text-sm uppercase tracking-wider mb-2">

                Level

              </p>

              <p className="text-zinc-200 text-lg">

                {plan.level}

              </p>

            </div>

            {/* DAYS */}
            <div>

              <p className="text-zinc-500 text-sm uppercase tracking-wider mb-2">

                Schedule

              </p>

              <p className="text-zinc-200 text-lg">

                {plan.days}

              </p>

            </div>

            {/* ANIMATED LINE */}
            <div className="mt-8 h-1 w-0 bg-green-400 rounded-full group-hover:w-full transition-all duration-500"></div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default WorkoutPlans