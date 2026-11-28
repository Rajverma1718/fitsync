function DashboardCards() {

  const cards = [
    {
      title: "Calories Burned",
      value: "540"
    },

    {
      title: "Workout Time",
      value: "2 hrs"
    },

    {
      title: "Water Intake",
      value: "3.5L"
    },

    {
      title: "Sleep",
      value: "8 hrs"
    }
  ]

  return (
    <div className="px-10 py-20">

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Fitness Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-3xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(34,197,94,0.15)]"
          >

            <h2 className="text-2xl text-gray-300">
              {card.title}
            </h2>

            <p className="text-6xl font-bold text-green-400 mt-8">
              {card.value}
            </p>

          </div>
        ))}

      </div>

    </div>
  )
}

export default DashboardCards