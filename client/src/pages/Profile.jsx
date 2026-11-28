import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import {
  getProfile,
  updateProfile
} from "../api/authApi"

import {
  User,
  Flame,
  Droplets,
  Moon,
  Target,
  Activity,
  Save,
  Trophy,
  Crown,
  Brain,
  Sparkles,
  CalendarDays,
  HeartPulse,
  Dumbbell,
  Apple,
  Footprints,
  Scale
} from "lucide-react"

import {
  getFitnessScore,
  getWorkoutStreak,
  getFitnessLevel,
  getAchievements,
  getReportSummary
} from "../utils/dailyStorage"


function Profile() {

  const user =
    JSON.parse(
      localStorage.getItem(
        "user"
      )
    )

  const profileKey =
    `fitnessProfile_${user?.email}`


  const [profile, setProfile] =
    useState({

      name: "",

      age: "",

      gender: "Male",

      height: "",

      weight: "",

      goal: "Muscle Gain",

      targetCalories: 2500,

      targetWater: 4,

      targetSleep: 8
    })


  const [fitnessScore, setFitnessScore] =
    useState(0)


  const [streak, setStreak] =
    useState(0)


  const [fitnessLevel, setFitnessLevel] =
    useState("Beginner")


  const [achievements, setAchievements] =
    useState({})


  const [report, setReport] =
    useState({})


  // =========================
  // LOAD PROFILE
  // =========================
  useEffect(() => {

    const loadProfile = async () => {

      try {

        // =========================
        // LOAD PROFILE FROM DATABASE
        // =========================
        const response =
          await getProfile()


        if (
          response?.success &&
          response?.user
        ) {

          const userData =
            response.user


          const serverProfile = {

            name:
              userData.name || "",

            age:
              userData.age || "",

            gender:
              userData.gender || "Male",

            height:
              userData.height || "",

            weight:
              userData.weight || "",

            goal:
              userData.goal || "Muscle Gain",

            targetCalories:
              userData.targetCalories || 2500,

            targetWater:
              userData.targetWater || 4,

            targetSleep:
              userData.targetSleep || 8
          }


          // =========================
          // UPDATE REACT STATE
          // =========================
          setProfile(
            serverProfile
          )


          // =========================
          // KEEP LOCAL CACHE
          // =========================
          localStorage.setItem(

            profileKey,

            JSON.stringify(
              serverProfile
            )
          )

        }

      }

      catch (error) {

        console.log(
          "Profile Load Error:",
          error
        )


        // =========================
        // FALLBACK TO LOCAL STORAGE
        // =========================
        try {

          const savedProfile =
            JSON.parse(
              localStorage.getItem(
                profileKey
              )
            )


          if (savedProfile) {

            setProfile(
              savedProfile
            )

          }

        }

        catch (localError) {

          console.log(
            "Local Profile Load Error:",
            localError
          )

        }

      }


      // =========================
      // FITNESS DATA
      // =========================
      setFitnessScore(
        getFitnessScore()
      )


      setStreak(
        getWorkoutStreak()
      )


      setFitnessLevel(
        getFitnessLevel()
      )


      setAchievements(
        getAchievements()
      )


      setReport(
        getReportSummary()
      )

    }


    loadProfile()

  }, [profileKey])


  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e) => {

    setProfile({

      ...profile,

      [e.target.name]:
        e.target.value

    })

  }


  // =========================
  // SAVE PROFILE
  // =========================
  const saveProfile = async () => {

    try {

      // =========================
      // PREPARE PROFILE DATA
      // =========================
      const profileData = {

        name:
          profile.name,

        age:
          Number(profile.age) || 0,

        gender:
          profile.gender,

        height:
          Number(profile.height) || 0,

        weight:
          Number(profile.weight) || 0,

        goal:
          profile.goal,

        targetCalories:
          Number(
            profile.targetCalories
          ) || 2500,

        targetWater:
          Number(
            profile.targetWater
          ) || 4,

        targetSleep:
          Number(
            profile.targetSleep
          ) || 8

      }


      // =========================
      // SAVE TO DATABASE
      // =========================
      const response =
        await updateProfile(
          profileData
        )


      if (
        response?.success
      ) {

        // =========================
        // UPDATE REACT STATE
        // =========================
        setProfile(
          profileData
        )


        // =========================
        // UPDATE LOCAL CACHE
        // =========================
        localStorage.setItem(

          profileKey,

          JSON.stringify(
            profileData
          )

        )


        // =========================
        // UPDATE LOGGED-IN USER
        // =========================
        const currentUser =
          JSON.parse(
            localStorage.getItem(
              "user"
            )
          ) || {}


        localStorage.setItem(

          "user",

          JSON.stringify({

            ...currentUser,

            name:
              profileData.name,

            age:
              profileData.age,

            gender:
              profileData.gender,

            height:
              profileData.height,

            weight:
              profileData.weight,

            goal:
              profileData.goal

          })

        )


        // =========================
        // SUCCESS MESSAGE
        // =========================
        alert(
          "Profile Saved Successfully 🚀"
        )


        // =========================
        // NOTIFY OTHER COMPONENTS
        // =========================
        window.dispatchEvent(
          new Event("storage")
        )

      }

      else {

        alert(
          "Unable to save profile"
        )

      }

    }

    catch (error) {

      console.log(
        "Profile Save Error:",
        error
      )


      alert(
        "Unable to save profile"
      )

    }

  }


  // =========================
  // BMI
  // =========================
  const bmi = (() => {

    const heightInMeters =
      Number(profile.height) / 100


    const bmiValue =
      Number(profile.weight) /
      (
        heightInMeters *
        heightInMeters
      )


    return bmiValue > 0
      ? bmiValue.toFixed(1)
      : 0

  })()


  // =========================
  // BMI STATUS
  // =========================
  let bmiStatus =
    "Normal"


  let bmiColor =
    "text-green-400"


  if (bmi < 18.5) {

    bmiStatus =
      "Underweight"


    bmiColor =
      "text-yellow-400"

  }

  else if (bmi >= 25) {

    bmiStatus =
      "Overweight"


    bmiColor =
      "text-red-400"

  }


  // =========================
  // AI SUMMARY
  // =========================
  let aiSummary =
    "Your fitness consistency is improving steadily."


  if (
    fitnessScore >= 80
  ) {

    aiSummary =
      "Excellent progress detected. Your hydration, workouts and recovery are highly balanced."

  }

  else if (
    fitnessScore >= 60
  ) {

    aiSummary =
      "Good consistency. Improve sleep and hydration slightly for better performance."

  }

  else if (
    fitnessScore >= 40
  ) {

    aiSummary =
      "Moderate activity detected. Increase workout consistency and recovery."

  }

  else {

    aiSummary =
      "Low activity detected. Build daily consistency with workouts and hydration."

  }


  // =========================
  // GOAL DATA
  // =========================
  const goalData = {

    "Muscle Gain": {

      title:
        "Muscle Gain",

      desc:
        "Focus on strength training and calorie surplus for lean muscle growth.",

      icon:
        <Dumbbell
          className="text-green-400"
          size={45}
        />,

      tips: [

        {
          icon:
            <Apple
              className="text-green-400"
              size={24}
            />,

          title:
            "High Protein Diet",

          desc:
            "Eat protein rich meals daily"
        },

        {
          icon:
            <Flame
              className="text-orange-400"
              size={24}
            />,

          title:
            "Calorie Surplus",

          desc:
            "Consume extra healthy calories"
        },

        {
          icon:
            <Moon
              className="text-purple-400"
              size={24}
            />,

          title:
            "Recovery Sleep",

          desc:
            "Sleep 7-8 hours consistently"
        },

        {
          icon:
            <Dumbbell
              className="text-yellow-400"
              size={24}
            />,

          title:
            "Heavy Workouts",

          desc:
            "Focus on strength training"
        }

      ]

    },


    "Fat Loss": {

      title:
        "Fat Loss",

      desc:
        "Burn fat with cardio, calorie deficit and consistency.",

      icon:
        <Flame
          className="text-orange-400"
          size={45}
        />,

      tips: [

        {
          icon:
            <HeartPulse
              className="text-red-400"
              size={24}
            />,

          title:
            "Cardio Training",

          desc:
            "Add cardio 4-5 days weekly"
        },

        {
          icon:
            <Scale
              className="text-cyan-400"
              size={24}
            />,

          title:
            "Calorie Deficit",

          desc:
            "Track calories carefully"
        },

        {
          icon:
            <Droplets
              className="text-cyan-400"
              size={24}
            />,

          title:
            "Hydration",

          desc:
            "Drink enough water daily"
        },

        {
          icon:
            <Footprints
              className="text-green-400"
              size={24}
            />,

          title:
            "Daily Steps",

          desc:
            "Walk 8k-10k steps daily"
        }

      ]

    },


    "Weight Loss": {

      title:
        "Weight Loss",

      desc:
        "Healthy weight reduction through balanced lifestyle habits.",

      icon:
        <Scale
          className="text-red-400"
          size={45}
        />,

      tips: [

        {
          icon:
            <Apple
              className="text-green-400"
              size={24}
            />,

          title:
            "Balanced Meals",

          desc:
            "Eat low calorie healthy foods"
        },

        {
          icon:
            <Footprints
              className="text-cyan-400"
              size={24}
            />,

          title:
            "Daily Activity",

          desc:
            "Increase walking and movement"
        },

        {
          icon:
            <Droplets
              className="text-blue-400"
              size={24}
            />,

          title:
            "Hydration",

          desc:
            "Stay hydrated all day"
        },

        {
          icon:
            <Moon
              className="text-purple-400"
              size={24}
            />,

          title:
            "Proper Sleep",

          desc:
            "Maintain healthy sleep routine"
        }

      ]

    },


    "Weight Gain": {

      title:
        "Weight Gain",

      desc:
        "Healthy weight gain with quality nutrition and workouts.",

      icon:
        <Crown
          className="text-yellow-400"
          size={45}
        />,

      tips: [

        {
          icon:
            <Apple
              className="text-green-400"
              size={24}
            />,

          title:
            "More Calories",

          desc:
            "Increase healthy calorie intake"
        },

        {
          icon:
            <Dumbbell
              className="text-orange-400"
              size={24}
            />,

          title:
            "Strength Training",

          desc:
            "Train muscles consistently"
        },

        {
          icon:
            <Brain
              className="text-cyan-400"
              size={24}
            />,

          title:
            "Consistency",

          desc:
            "Avoid skipping meals"
        },

        {
          icon:
            <Moon
              className="text-purple-400"
              size={24}
            />,

          title:
            "Recovery",

          desc:
            "Sleep and recover properly"
        }

      ]

    },


    "Maintenance": {

      title:
        "Maintenance",

      desc:
        "Maintain your current body and healthy active lifestyle.",

      icon:
        <Target
          className="text-green-400"
          size={45}
        />,

      tips: [

        {
          icon:
            <Apple
              className="text-green-400"
              size={24}
            />,

          title:
            "Balanced Nutrition",

          desc:
            "Maintain healthy food balance"
        },

        {
          icon:
            <Activity
              className="text-cyan-400"
              size={24}
            />,

          title:
            "Active Lifestyle",

          desc:
            "Stay active every day"
        },

        {
          icon:
            <Droplets
              className="text-blue-400"
              size={24}
            />,

          title:
            "Hydration",

          desc:
            "Drink 3-4L water daily"
        },

        {
          icon:
            <Dumbbell
              className="text-yellow-400"
              size={24}
            />,

          title:
            "Workout Consistency",

          desc:
            "Continue regular workouts"
        }

      ]

    }

  }


  // =========================
  // CURRENT GOAL
  // =========================
  const currentGoal =
    goalData[
      profile.goal
    ] || goalData["Maintenance"]


  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">


      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute top-10 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      </div>


      {/* NAVBAR */}
      <Navbar />


      {/* HEADER */}
      <div className="pt-32 pb-12 text-center px-6">

        <h1 className="text-6xl font-black text-green-400 mb-4">

          Premium Fitness Profile

        </h1>

        <p className="text-zinc-400 text-xl max-w-4xl mx-auto">

          AI powered fitness analytics, goals, body tracking and performance insights.

        </p>

      </div>


      {/* TOP STATS */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-6 mb-10">


        <div className="bg-zinc-900/80 border border-green-500/20 rounded-3xl p-6 backdrop-blur-xl shadow-[0_0_25px_rgba(34,197,94,0.1)]">

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-2xl font-bold mb-3">

                Fitness Score

              </h2>

              <p className="text-5xl font-black text-green-400">

                {fitnessScore}%

              </p>

            </div>

            <Activity
              size={55}
              className="text-green-400"
            />

          </div>

        </div>


        <div className="bg-zinc-900/80 border border-orange-500/20 rounded-3xl p-6 backdrop-blur-xl shadow-[0_0_25px_rgba(249,115,22,0.1)]">

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-2xl font-bold mb-3">

                Workout Streak

              </h2>

              <p className="text-5xl font-black text-orange-400">

                {streak}

              </p>

            </div>

            <Flame
              size={55}
              className="text-orange-400"
            />

          </div>

        </div>


        <div className="bg-zinc-900/80 border border-yellow-500/20 rounded-3xl p-6 backdrop-blur-xl shadow-[0_0_25px_rgba(234,179,8,0.1)]">

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-2xl font-bold mb-3">

                Fitness Level

              </h2>

              <p className="text-4xl font-black text-yellow-400">

                {fitnessLevel}

              </p>

            </div>

            <Crown
              size={55}
              className="text-yellow-400"
            />

          </div>

        </div>


        <div className="bg-zinc-900/80 border border-cyan-500/20 rounded-3xl p-6 backdrop-blur-xl shadow-[0_0_25px_rgba(6,182,212,0.1)]">

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-2xl font-bold mb-3">

                BMI

              </h2>

              <p className="text-5xl font-black text-cyan-400">

                {bmi}

              </p>

              <p className={`${bmiColor} mt-2 font-bold`}>

                {bmiStatus}

              </p>

            </div>

            <Target
              size={55}
              className="text-cyan-400"
            />

          </div>

        </div>


      </section>


      {/* MAIN */}
      <section className="grid lg:grid-cols-2 gap-8 px-6 pb-20">


        {/* LEFT */}
        <div className="bg-zinc-900/80 border border-green-500/20 rounded-3xl p-8 backdrop-blur-xl">


          <div className="flex items-center gap-4 mb-8">

            <User
              size={40}
              className="text-green-400"
            />

            <h2 className="text-4xl font-bold">

              Personal Information

            </h2>

          </div>


          <div className="grid md:grid-cols-2 gap-6">


            <div>

              <label className="block mb-2 text-zinc-400">

                Full Name

              </label>

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                className="w-full bg-black border border-zinc-700 rounded-2xl p-4 outline-none focus:border-green-400"
              />

            </div>


            <div>

              <label className="block mb-2 text-zinc-400">

                Age

              </label>

              <input
                type="number"
                name="age"
                value={profile.age}
                onChange={handleChange}
                className="w-full bg-black border border-zinc-700 rounded-2xl p-4 outline-none focus:border-green-400"
              />

            </div>


            <div>

              <label className="block mb-2 text-zinc-400">

                Gender

              </label>

              <select
                name="gender"
                value={profile.gender}
                onChange={handleChange}
                className="w-full bg-black border border-zinc-700 rounded-2xl p-4 outline-none focus:border-green-400"
              >

                <option>
                  Male
                </option>

                <option>
                  Female
                </option>

              </select>

            </div>


            <div>

              <label className="block mb-2 text-zinc-400">

                Height (cm)

              </label>

              <input
                type="number"
                name="height"
                value={profile.height}
                onChange={handleChange}
                className="w-full bg-black border border-zinc-700 rounded-2xl p-4 outline-none focus:border-green-400"
              />

            </div>


            <div>

              <label className="block mb-2 text-zinc-400">

                Weight (kg)

              </label>

              <input
                type="number"
                name="weight"
                value={profile.weight}
                onChange={handleChange}
                className="w-full bg-black border border-zinc-700 rounded-2xl p-4 outline-none focus:border-green-400"
              />

            </div>


            <div>

              <label className="block mb-2 text-zinc-400">

                Fitness Goal

              </label>

              <select
                name="goal"
                value={profile.goal}
                onChange={handleChange}
                className="w-full bg-black border border-zinc-700 rounded-2xl p-4 outline-none focus:border-green-400"
              >

                <option>
                  Muscle Gain
                </option>

                <option>
                  Fat Loss
                </option>

                <option>
                  Weight Loss
                </option>

                <option>
                  Weight Gain
                </option>

                <option>
                  Maintenance
                </option>

              </select>

            </div>


          </div>


          <button
            onClick={saveProfile}
            className="w-full mt-10 bg-green-500 hover:bg-green-600 transition py-5 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(34,197,94,0.3)]"
          >

            <Save size={26} />

            Save Profile

          </button>


        </div>


        {/* RIGHT */}
        <div className="bg-zinc-900/80 border border-green-500/20 rounded-3xl p-8 backdrop-blur-xl">


          <div className="flex items-center gap-4 mb-8">

            <Brain
              size={40}
              className="text-green-400"
            />

            <h2 className="text-4xl font-bold">

              Goal Recommendation

            </h2>

          </div>


          {/* MAIN GOAL CARD */}
          <div className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/30 rounded-3xl p-6 mb-6">

            <div className="flex items-center gap-5">

              <div className="bg-black/40 p-5 rounded-3xl">

                {currentGoal.icon}

              </div>


              <div>

                <h2 className="text-4xl font-black text-green-400 mb-2">

                  {currentGoal.title}

                </h2>

                <p className="text-zinc-300 text-lg leading-relaxed">

                  {currentGoal.desc}

                </p>

              </div>

            </div>

          </div>


          {/* TIPS */}
          <div className="space-y-5">

            {

              currentGoal.tips.map(

                (
                  tip,
                  index
                ) => (

                  <div
                    key={index}
                    className="bg-black/60 border border-zinc-800 hover:border-green-500/40 transition rounded-2xl p-5 flex items-center gap-5"
                  >

                    <div className="bg-zinc-900 p-4 rounded-2xl">

                      {tip.icon}

                    </div>


                    <div>

                      <h3 className="text-xl font-bold text-white mb-1">

                        {tip.title}

                      </h3>

                      <p className="text-zinc-400">

                        {tip.desc}

                      </p>

                    </div>

                  </div>

                )

              )

            }

          </div>


          {/* AI SUMMARY */}
          <div className="mt-8 bg-black/50 border border-zinc-800 rounded-3xl p-6">

            <div className="flex items-center gap-4 mb-4">

              <Sparkles
                size={30}
                className="text-yellow-400"
              />

              <h2 className="text-3xl font-bold text-green-400">

                AI Summary

              </h2>

            </div>

            <p className="text-zinc-300 text-lg leading-relaxed">

              {aiSummary}

            </p>

          </div>


        </div>


      </section>


    </div>

  )

}


export default Profile