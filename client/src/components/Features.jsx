function Features() {

  const features = [
    "AI Workout Suggestions",
    "Nutrition Tracking",
    "Sleep Monitoring",
    "Water Intake Tracking",
    "Mood Analysis",
    "Fitness Dashboard"
  ]

  return (
    <div className="px-10 py-20">

      <h1 className="text-5xl font-bold text-green-400 text-center mb-16">
        Features
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white/10 p-8 rounded-3xl border border-gray-800 hover:scale-105 transition-all"
          >

            <h2 className="text-2xl font-semibold">
              {feature}
            </h2>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Features