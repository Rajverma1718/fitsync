function WeeklyReport() {

  const reports = [
    {
      title: "Calories Burned",
      value: "3500"
    },

    {
      title: "Workout Sessions",
      value: "5"
    },

    {
      title: "Water Intake",
      value: "21L"
    },

    {
      title: "Sleep Average",
      value: "7.5 hrs"
    }
  ]

  return (
    <div className="px-10 py-24">

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Weekly Report
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {reports.map((report, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-green-500/20 to-black border border-green-500/20 p-8 rounded-3xl text-center shadow-[0_0_40px_rgba(34,197,94,0.15)]"
          >

            <h2 className="text-2xl text-gray-300">
              {report.title}
            </h2>

            <p className="text-5xl font-bold text-green-400 mt-8">
              {report.value}
            </p>

          </div>
        ))}

      </div>

    </div>
  )
}

export default WeeklyReport