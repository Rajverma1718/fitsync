function DashboardCards() {

  const cards = [

    {
      title: "Workouts",
      value: "12 Sessions",
      desc: "Weekly workout progress"
    },

    {
      title: "Calories",
      value: "2200 kcal",
      desc: "Daily calorie intake"
    },

    {
      title: "Sleep",
      value: "7h 45m",
      desc: "Average sleep duration"
    },

    {
      title: "Water",
      value: "3.2 Liters",
      desc: "Daily hydration level"
    }

  ]

  return (

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      {cards.map((card, index) => (

        <div

          key={index}

          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-xl hover:scale-105 transition-all duration-300 hover:border-green-500"

        >

          <h1 className="text-3xl font-bold text-green-400 mb-4">

            {card.title}

          </h1>

          <h2 className="text-4xl font-extrabold text-white mb-3">

            {card.value}

          </h2>

          <p className="text-zinc-400 text-lg">

            {card.desc}

          </p>

        </div>

      ))}

    </div>
  )
}

export default DashboardCards