import Navbar from "../components/Navbar"

import {
  Trophy,
  Flame,
  Droplets,
  Moon,
  Dumbbell,
  Crown,
  Lock,
  Star,
  ShieldCheck,
  Sparkles,
  Medal,
  Target,
  TrendingUp,
  Brain,
  Zap,
  Activity
} from "lucide-react"

import {
  getAchievements,
  getWorkoutStreak,
  getBestStreak,
  getDailyData,
  getFitnessScore,
  getFitnessLevel,
  getReportSummary
} from "../utils/dailyStorage"

function Achievements() {

  const achievements =
    getAchievements()

  const streak =
    getWorkoutStreak()

  const bestStreak =
    getBestStreak()

  const fitnessScore =
    getFitnessScore()

  const fitnessLevel =
    getFitnessLevel()

  const report =
    getReportSummary()

  const allData =
    getDailyData()

  // TOTALS
  const totalCalories =
    allData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.calories || 0
        ),
      0
    )

  const totalWater =
    allData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.water || 0
        ),
      0
    )

  const totalWorkouts =
    allData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.workouts || 0
        ),
      0
    )

  // XP SYSTEM
  const totalXP =

    totalWorkouts * 50 +

    totalCalories / 10 +

    totalWater * 5 +

    bestStreak * 20

  // PLAYER RANK
  let playerRank =
    "Bronze"

  let rankColor =
    "text-orange-400"

  if (totalXP >= 1000) {

    playerRank =
      "Silver"

    rankColor =
      "text-zinc-300"
  }

  if (totalXP >= 3000) {

    playerRank =
      "Gold"

    rankColor =
      "text-yellow-400"
  }

  if (totalXP >= 7000) {

    playerRank =
      "Elite"

    rankColor =
      "text-cyan-400"
  }

  if (totalXP >= 12000) {

    playerRank =
      "Legend"

    rankColor =
      "text-pink-400"
  }

  // ACHIEVEMENTS
  const achievementList = [

    {
      title:
        "Beginner Starter",

      icon:
        <Dumbbell
          size={42}
          className="text-green-400"
        />,

      unlocked:
        achievements.beginner,

      description:
        "Complete your first workout.",

      progress:
        Math.min(
          totalWorkouts * 100,
          100
        ),

      xp: 100
    },

    {
      title:
        "Consistency King",

      icon:
        <Flame
          size={42}
          className="text-orange-400"
        />,

      unlocked:
        achievements.consistencyKing,

      description:
        "Maintain a 7-day streak.",

      progress:
        Math.min(
          (streak / 7) * 100,
          100
        ),

      xp: 300
    },

    {
      title:
        "Calorie Crusher",

      icon:
        <Trophy
          size={42}
          className="text-yellow-400"
        />,

      unlocked:
        achievements.calorieCrusher,

      description:
        "Burn 10,000 calories.",

      progress:
        Math.min(
          (
            totalCalories /
            10000
          ) *
            100,
          100
        ),

      xp: 500
    },

    {
      title:
        "Hydration Master",

      icon:
        <Droplets
          size={42}
          className="text-cyan-400"
        />,

      unlocked:
        achievements.hydrationMaster,

      description:
        "Drink 50L water total.",

      progress:
        Math.min(
          (
            totalWater / 50
          ) *
            100,
          100
        ),

      xp: 400
    },

    {
      title:
        "Sleep King",

      icon:
        <Moon
          size={42}
          className="text-purple-400"
        />,

      unlocked:
        bestStreak >= 14,

      description:
        "Reach 14 best streak days.",

      progress:
        Math.min(
          (
            bestStreak /
            14
          ) *
            100,
          100
        ),

      xp: 700
    },

    {
      title:
        "Fitness Legend",

      icon:
        <Crown
          size={42}
          className="text-pink-400"
        />,

      unlocked:
        totalWorkouts >= 50,

      description:
        "Complete 50 workouts.",

      progress:
        Math.min(
          (
            totalWorkouts /
            50
          ) *
            100,
          100
        ),

      xp: 1200
    }
  ]

  const unlockedCount =
    achievementList.filter(
      (item) =>
        item.unlocked
    ).length

  // AI ANALYSIS
  let aiSummary =
    "Your consistency is steadily improving."

  if (
    fitnessScore >= 80
  ) {

    aiSummary =
      "Excellent progress detected. Your performance, hydration and recovery are highly balanced."
  }

  else if (
    fitnessScore >= 60
  ) {

    aiSummary =
      "Strong consistency detected. Improve recovery slightly to unlock faster progress."
  }

  else {

    aiSummary =
      "More workout consistency and recovery are needed to unlock elite performance."
  }

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute top-10 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HEADER */}
      <div className="pt-32 pb-16 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full shadow-[0_0_40px_rgba(34,197,94,0.25)]">

            <Trophy
              size={60}
              className="text-green-400"
            />

          </div>

        </div>

        <h1 className="text-6xl font-bold text-green-400 mb-6">

          Achievement Center

        </h1>

        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto">

          Unlock badges, rewards,
          ranks and elite milestones
          through fitness consistency.

        </p>

      </div>

      {/* OVERVIEW */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-6 mb-14">

        {/* UNLOCKED */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <Star
            size={42}
            className="text-yellow-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {unlockedCount}

          </h2>

          <p className="text-zinc-400 mt-2">

            Achievements Unlocked

          </p>

        </div>

        {/* XP */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <Zap
            size={42}
            className="text-cyan-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {Math.round(totalXP)}

          </h2>

          <p className="text-zinc-400 mt-2">

            Total XP

          </p>

        </div>

        {/* STREAK */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <Flame
            size={42}
            className="text-orange-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {streak}

          </h2>

          <p className="text-zinc-400 mt-2">

            Current Streak

          </p>

        </div>

        {/* RANK */}
        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <Crown
            size={42}
            className={`${rankColor} mx-auto mb-4`}
          />

          <h2 className={`text-5xl font-bold ${rankColor}`}>

            {playerRank}

          </h2>

          <p className="text-zinc-400 mt-2">

            Player Rank

          </p>

        </div>

      </section>

      {/* FITNESS PROFILE */}
      <section className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 px-6 mb-14">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <Activity
            size={40}
            className="text-green-400 mb-5"
          />

          <h2 className="text-4xl font-black text-green-400 mb-3">

            {fitnessScore}%

          </h2>

          <p className="text-zinc-300">

            Fitness Score

          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <ShieldCheck
            size={40}
            className="text-cyan-400 mb-5"
          />

          <h2 className="text-4xl font-black text-green-400 mb-3">

            {fitnessLevel}

          </h2>

          <p className="text-zinc-300">

            Fitness Level

          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <Target
            size={40}
            className="text-purple-400 mb-5"
          />

          <h2 className="text-4xl font-black text-green-400 mb-3">

            {bestStreak}

          </h2>

          <p className="text-zinc-300">

            Best Streak

          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <TrendingUp
            size={40}
            className="text-yellow-400 mb-5"
          />

          <h2 className="text-4xl font-black text-green-400 mb-3">

            {report.totalWorkouts}

          </h2>

          <p className="text-zinc-300">

            Total Workouts

          </p>

        </div>

      </section>

      {/* AI SUMMARY */}
      <section className="px-6 mb-14">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex items-center gap-5 mb-8">

            <Brain
              size={50}
              className="text-green-400"
            />

            <div>

              <h2 className="text-5xl font-bold text-green-400">

                AI Achievement Analysis

              </h2>

              <p className="text-zinc-400 mt-2 text-lg">

                Smart performance evaluation

              </p>

            </div>

          </div>

          <div className="bg-black border border-zinc-800 rounded-3xl p-8">

            <p className="text-2xl text-zinc-300 leading-relaxed">

              {aiSummary}

            </p>

          </div>

        </div>

      </section>

      {/* ACHIEVEMENTS */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 px-6 pb-20">

        {achievementList.map(
          (
            achievement,
            index
          ) => (

            <div
              key={index}
              className={`rounded-3xl p-8 border shadow-2xl transition duration-300 hover:scale-[1.02] ${
                achievement.unlocked
                  ? "bg-zinc-900 border-green-500/30"
                  : "bg-zinc-950 border-zinc-800 opacity-70"
              }`}
            >

              {/* TOP */}
              <div className="flex justify-between items-start mb-8">

                <div>

                  {achievement.icon}

                </div>

                <div>

                  {achievement.unlocked ? (

                    <div className="bg-green-500 text-black px-4 py-2 rounded-xl font-bold">

                      Unlocked

                    </div>

                  ) : (

                    <div className="bg-zinc-800 text-zinc-400 px-4 py-2 rounded-xl font-bold flex items-center gap-2">

                      <Lock size={16} />

                      Locked

                    </div>

                  )}

                </div>

              </div>

              {/* TITLE */}
              <h2 className="text-3xl font-bold text-green-400 mb-4">

                {achievement.title}

              </h2>

              {/* DESCRIPTION */}
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">

                {achievement.description}

              </p>

              {/* XP */}
              <div className="flex items-center gap-3 mb-6">

                <Medal
                  size={22}
                  className="text-yellow-400"
                />

                <span className="text-yellow-400 font-bold text-lg">

                  +{achievement.xp} XP

                </span>

              </div>

              {/* PROGRESS */}
              <div>

                <div className="flex justify-between mb-3">

                  <span className="text-zinc-400">

                    Progress

                  </span>

                  <span className="text-green-400 font-bold">

                    {Math.round(
                      achievement.progress
                    )}
                    %

                  </span>

                </div>

                <div className="w-full h-5 bg-black rounded-full overflow-hidden">

                  <div
                    className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500 rounded-full transition-all duration-700"
                    style={{
                      width: `${achievement.progress}%`
                    }}
                  ></div>

                </div>

              </div>

            </div>
          )
        )}

      </section>

      {/* FINAL CARD */}
      <section className="px-6 pb-20">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">

            <Sparkles
              size={45}
              className="text-yellow-400"
            />

            <h2 className="text-5xl font-bold text-green-400">

              Elite Progress Overview

            </h2>

          </div>

          <div className="bg-black border border-zinc-800 rounded-3xl p-8">

            <p className="text-2xl text-zinc-300 leading-relaxed">

              You currently hold the
              {" "}
              <span className={`${rankColor} font-bold`}>

                {playerRank}

              </span>
              {" "}
              rank with
              {" "}
              <span className="text-cyan-400 font-bold">

                {Math.round(totalXP)}

              </span>
              {" "}
              XP points and
              {" "}
              <span className="text-green-400 font-bold">

                {unlockedCount}

              </span>
              {" "}
              unlocked achievements.
              Your best streak is
              {" "}
              <span className="text-orange-400 font-bold">

                {bestStreak}

              </span>
              {" "}
              days with
              {" "}
              <span className="text-yellow-400 font-bold">

                {report.totalWorkouts}

              </span>
              {" "}
              completed workouts.

            </p>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Achievements