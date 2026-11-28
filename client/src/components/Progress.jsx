function Progress() {

  const progress = [
    {
      title: "Workout Goal",
      value: "75%"
    },

    {
      title: "Hydration",
      value: "80%"
    },

    {
      title: "Sleep Quality",
      value: "90%"
    }
  ]

  return (
    <div className="px-10 py-24">

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Daily Progress
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {progress.map((item, index) => (
          <div
            key={index}
            className="bg-white/10 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-[0_0_40px_rgba(34,197,94,0.15)]"
          >

            <h2 className="text-2xl text-gray-300">
              {item.title}
            </h2>

            <div className="w-full bg-black/40 rounded-full h-5 mt-8 overflow-hidden">

              <div
                className="bg-green-500 h-full rounded-full"
                style={{ width: item.value }}
              ></div>

            </div>

            <p className="text-4xl font-bold text-green-400 mt-6">
              {item.value}
            </p>

          </div>
        ))}

      </div>

    </div>
  )
}

export default Progress