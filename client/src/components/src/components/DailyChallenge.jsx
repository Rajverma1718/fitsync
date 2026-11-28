function DailyChallenge() {

  const challenges = [
    "Drink 3L Water",
    "Complete 10K Steps",
    "30 Min Workout",
    "Sleep Before 11 PM"
  ]

  return (
    <div className="px-10 py-24">

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Daily Challenges
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {challenges.map((challenge, index) => (
          <div
            key={index}
            className="bg-white/10 border border-white/10 p-8 rounded-3xl"
          >

            <h2 className="text-2xl font-semibold">
              {challenge}
            </h2>

          </div>
        ))}

      </div>

    </div>
  )
}

export default DailyChallenge