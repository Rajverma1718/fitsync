import { Link } from "react-router-dom"

import {
  Dumbbell,
  Apple,
  Droplets,
  Moon,
  Activity,
  BarChart3,
  Trophy,
  Flame,
  Brain,
  TrendingUp,
  Target,
  CheckCircle2,
  Footprints
} from "lucide-react"

import {
  useEffect,
  useState
} from "react"

import Navbar from "../components/Navbar"

import {
  getDailyData
} from "../utils/dailyStorage"

import { getWater } from "../api/waterApi"
import { getTodaySteps } from "../api/stepsApi"
import { getWorkouts } from "../api/workoutApi"
import { getSleep } from "../api/sleepApi"

const getRecords = (response, keys) => {
  if (Array.isArray(response)) return response

  for (const key of keys) {
    if (Array.isArray(response?.[key])) return response[key]
  }

  return []
}

const getRecordDate = (record) => {
  const value = record?.createdAt || record?.date
  if (!value) return null

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

const isTodayRecord = (record) => {
  const date = getRecordDate(record)
  return Boolean(date && date.toDateString() === new Date().toDateString())
}

const calculateWorkoutStreak = (workouts) => {
  const days = new Set(
    workouts
      .map(getRecordDate)
      .filter(Boolean)
      .map((date) => date.toDateString())
  )

  const cursor = new Date()
  if (!days.has(cursor.toDateString())) {
    cursor.setDate(cursor.getDate() - 1)
  }

  let count = 0
  while (days.has(cursor.toDateString())) {
    count += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  return count
}


// ============================================================
// TRACKERS PAGE
// ============================================================

export default function Trackers() {

  const [waterIntake, setWaterIntake] =
    useState(0)

  const [waterGoal, setWaterGoal] =
    useState(4)

  const [stepsToday, setStepsToday] =
    useState(0)

  const [stepGoal, setStepGoal] =
    useState(8000)

  const [fitnessScore, setFitnessScore] =
    useState(0)

  const [streak, setStreak] =
    useState(0)

  const [todayData, setTodayData] =
    useState({
      workouts: 0,
      calories: 0,
      sleep: 0,
      meals: 0
    })


  // ============================================================
  // LOAD ALL TRACKER DATA
  // ============================================================

  useEffect(() => {

    const loadData = async () => {

      try {

        // Load each server-backed tracker independently so one failed
        // request does not prevent the other trackers from updating.
        const [waterResult, workoutsResult, sleepResult, stepsResult] =
          await Promise.allSettled([
            getWater(),
            getWorkouts(),
            getSleep(),
            getTodaySteps()
          ])

        const waterResponse =
          waterResult.status === "fulfilled"
            ? waterResult.value
            : null

        const workoutsResponse =
          workoutsResult.status === "fulfilled"
            ? workoutsResult.value
            : null

        const sleepResponse =
          sleepResult.status === "fulfilled"
            ? sleepResult.value
            : null

        const stepsResponse =
          stepsResult.status === "fulfilled"
            ? stepsResult.value
            : null

        const waterRecords =
          getRecords(waterResponse, [
            "water",
            "waterRecords",
            "data"
          ])

        const workoutRecords =
          getRecords(workoutsResponse, [
            "workouts",
            "data"
          ])

        const sleepRecords =
          getRecords(sleepResponse, [
            "sleep",
            "sleepRecords",
            "data"
          ])


        // ======================================================
        // TODAY
        // ======================================================

        const today =
          new Date().toDateString()

        let currentWaterGoal = 4

        try {
          const currentUser = JSON.parse(
            localStorage.getItem("user") || "null"
          )
          const profile = currentUser?.email
            ? JSON.parse(
                localStorage.getItem(
                  `fitnessProfile_${currentUser.email}`
                ) || "null"
              )
            : null
          const savedGoal = Number(profile?.targetWater)

          if (Number.isFinite(savedGoal) && savedGoal > 0) {
            currentWaterGoal = savedGoal
          }
        } catch (profileError) {
          console.warn("Could not read saved water goal:", profileError)
        }

        setWaterGoal(currentWaterGoal)


        // ======================================================
        // TODAY'S WATER
        // ======================================================

        const todayWater =
          Array.isArray(waterRecords)

            ? waterRecords
                .filter((item) => {

                  const recordDate =
                    item.createdAt ||
                    item.date

                  if (!recordDate) {
                    return false
                  }

                  return (
                    new Date(recordDate)
                      .toDateString() === today
                  )

                })
                .reduce(
                  (
                    total,
                    item
                  ) => {

                    return (
                      total +
                      Number(
                        item.amount || 0
                      )
                    )

                  },
                  0
                )

            : 0


        setWaterIntake(
          todayWater
        )


        // ======================================================
        // LOAD TODAY'S STEPS
        // ======================================================
        //
        // IMPORTANT:
        // We use the dedicated /steps/today API.
        // This avoids depending on frontend date matching.
        //
        // ======================================================

        // ======================================================
        // NORMALIZE TODAY STEP RECORD
        // ======================================================

        let todayStepRecord = null


        if (
          stepsResponse?.steps &&
          !Array.isArray(
            stepsResponse.steps
          )
        ) {

          todayStepRecord =
            stepsResponse.steps

        }

        else if (
          stepsResponse?.data &&
          !Array.isArray(
            stepsResponse.data
          )
        ) {

          todayStepRecord =
            stepsResponse.data

        }

        else if (
          stepsResponse?.record
        ) {

          todayStepRecord =
            stepsResponse.record

        }

        else if (
          stepsResponse &&
          typeof stepsResponse ===
            "object" &&
          !Array.isArray(
            stepsResponse
          ) &&
          (
            stepsResponse.steps !==
              undefined ||
            stepsResponse.goal !==
              undefined
          )
        ) {

          todayStepRecord =
            stepsResponse

        }


        // ======================================================
        // SET TODAY'S STEPS
        // ======================================================

        if (todayStepRecord) {

          const currentSteps =
            Number(
              todayStepRecord.steps || 0
            )

          const currentGoal =
            Number(
              todayStepRecord.goal ||
              todayStepRecord.stepGoal ||
              8000
            )


          setStepsToday(
            currentSteps
          )

          setStepGoal(
            currentGoal > 0
              ? currentGoal
              : 8000
          )

        }

        else {

          setStepsToday(0)

          setStepGoal(8000)

        }


        // ======================================================
        // DAILY DATA
        // ======================================================

        const dailyData = getDailyData()
        const todayDate = new Date().toLocaleDateString()
        const todayLocalRecord = Array.isArray(dailyData)
          ? dailyData.find((item) => item.date === todayDate)
          : null

        const todayWorkouts = workoutRecords.filter(isTodayRecord)
        const todaySleepRecords = sleepRecords.filter(isTodayRecord)
        const todayCalories = todayWorkouts.reduce(
          (total, workout) =>
            total + Number(workout.caloriesBurned || 0),
          0
        )
        const todaySleep = todaySleepRecords.reduce(
          (total, sleep) => total + Number(sleep.hours || 0),
          0
        )
        const meals = Number(todayLocalRecord?.meals || 0)

        setTodayData({
          workouts: todayWorkouts.length,
          calories: todayCalories,
          sleep: todaySleep,
          meals
        })


        // ======================================================
        // FITNESS SCORE
        // ======================================================

        let score = 0
        if (todayWorkouts.length > 0) score += 25
        if (todayWater >= currentWaterGoal) score += 25
        if (todaySleep >= 7) score += 25
        if (meals >= 2) score += 25
        setFitnessScore(score)


        // ======================================================
        // WORKOUT STREAK
        // ======================================================

        setStreak(calculateWorkoutStreak(workoutRecords))

        if (waterResult.status === "rejected") {
          console.error("Could not load water records:", waterResult.reason)
        }
        if (workoutsResult.status === "rejected") {
          console.error("Could not load workouts:", workoutsResult.reason)
        }
        if (sleepResult.status === "rejected") {
          console.error("Could not load sleep records:", sleepResult.reason)
        }
        if (stepsResult.status === "rejected") {
          console.error("Could not load today's steps:", stepsResult.reason)
        }

      }

      catch (error) {

        console.error(
          "Trackers Load Error:",
          error
        )

      }

    }


    // ==========================================================
    // INITIAL LOAD
    // ==========================================================

    loadData()


    // ==========================================================
    // REFRESH WHEN TAB BECOMES ACTIVE
    // ==========================================================

    const handleFocus =
      () => {

        loadData()

      }


    window.addEventListener(
      "focus",
      handleFocus
    )


    // ==========================================================
    // REFRESH WHEN PAGE BECOMES VISIBLE
    // ==========================================================

    const handleVisibility =
      () => {

        if (
          document.visibilityState ===
          "visible"
        ) {

          loadData()

        }

      }


    document.addEventListener(
      "visibilitychange",
      handleVisibility
    )


    return () => {

      window.removeEventListener(
        "focus",
        handleFocus
      )

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      )

    }

  }, [])


  // ============================================================
  // STEP PROGRESS
  // ============================================================

  const stepProgress =
    stepGoal > 0

      ? Math.min(
          100,
          Math.round(
            (
              stepsToday /
              stepGoal
            ) * 100
          )
        )

      : 0


  const stepsCompleted =
    stepsToday >= stepGoal


  // ============================================================
  // TRACKER DATA
  // ============================================================

  const trackers = [

    {
      title:
        "Workout Tracker",

      desc:
        "Track exercises, calories and workout intensity.",

      path:
        "/workouts",

      icon:
        <Dumbbell
          size={42}
        />,

      progress:
        todayData.workouts > 0
          ? 100
          : 0

    },


    {
      title:
        "Nutrition Tracker",

      desc:
        "Monitor meals, macros and nutrition quality.",

      path:
        "/nutrition",

      icon:
        <Apple
          size={42}
        />,

      progress:
        todayData.meals > 0
          ? 100
          : 0

    },


    {
      title:
        "Water Intake Tracker",

      desc:
        "Track hydration goals and recovery levels.",

      path:
        "/water-tracker",

      icon:
        <Droplets
          size={42}
        />,

      progress:
        Math.min(
          100,
          Math.round(
            (
              waterIntake /
              waterGoal
            ) * 100
          )
        )

    },


    {
      title:
        "Daily Steps Tracker",

      desc:
        "Track daily steps, step goals and activity progress.",

      path:
        "/steps",

      icon:
        <Footprints
          size={42}
        />,

      progress:
        stepProgress

    },


    {
      title:
        "BMI Calculator",

      desc:
        "Calculate BMI and analyze body composition.",

      path:
        "/bmi-calculator",

      icon:
        <Activity
          size={42}
        />,

      progress:
        100

    },


    {
      title:
        "Sleep Tracker",

      desc:
        "Improve recovery and monitor sleep quality.",

      path:
        "/sleep",

      icon:
        <Moon
          size={42}
        />,

      progress:
        todayData.sleep > 0

          ? Math.min(
              100,
              Math.round(
                (
                  todayData.sleep /
                  8
                ) * 100
              )
            )

          : 0

    },


    {
      title:
        "Advanced Analytics",

      desc:
        "View charts, trends and AI performance insights.",

      path:
        "/analytics",

      icon:
        <BarChart3
          size={42}
        />,

      progress:
        100

    }

  ]


  // ============================================================
  // DAILY COMPLETION
  // ============================================================

  const completedTrackers =
    trackers.filter(
      (item) =>
        item.progress >= 100
    ).length


  const dailyProgress =
    trackers.length > 0

      ? Math.round(
          (
            completedTrackers /
            trackers.length
          ) * 100
        )

      : 0


  // ============================================================
  // UI
  // ============================================================

  return (

    <div
      className="
        min-h-screen
        bg-black
        text-white
        overflow-hidden
      "
    >

      {/* ======================================================
          NAVBAR
      ====================================================== */}

      <Navbar />


      {/* ======================================================
          BACKGROUND
      ====================================================== */}

      <div
        className="
          fixed
          inset-0
          -z-10
        "
      >

        <div
          className="
            absolute
            top-20
            left-20
            w-72
            h-72
            bg-green-500/20
            rounded-full
            blur-3xl
            animate-pulse
          "
        />

        <div
          className="
            absolute
            bottom-20
            right-20
            w-96
            h-96
            bg-cyan-500/10
            rounded-full
            blur-3xl
            animate-bounce
          "
        />

      </div>


      {/* ======================================================
          HEADER
      ====================================================== */}

      <div
        className="
          text-center
          pt-32
          pb-16
          px-6
        "
      >

        <div
          className="
            flex
            justify-center
            mb-6
          "
        >

          <div
            className="
              bg-green-500/10
              border
              border-green-500
              p-5
              rounded-full
              shadow-[0_0_40px_rgba(34,197,94,0.25)]
            "
          >

            <Target
              size={60}
              className="text-green-400"
            />

          </div>

        </div>


        <h1
          className="
            text-6xl
            font-extrabold
            text-green-400
            tracking-wide
            drop-shadow-lg
          "
        >

          Fitness Tracker Hub

        </h1>


        <p
          className="
            text-zinc-400
            mt-6
            text-2xl
            max-w-4xl
            mx-auto
            leading-relaxed
          "
        >

          Manage workouts, nutrition,
          hydration, sleep, daily steps
          and advanced AI-powered fitness tracking.

        </p>

      </div>


      {/* ======================================================
          LIVE OVERVIEW
      ====================================================== */}

      <section
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-6
          px-8
          mb-14
        "
      >

        {/* FITNESS SCORE */}

        <div
          className="
            bg-zinc-900
            border
            border-green-500
            rounded-3xl
            p-8
            text-center
            shadow-lg
            hover:scale-[1.02]
            transition
          "
        >

          <Trophy
            size={42}
            className="text-yellow-400 mx-auto mb-5"
          />

          <h2
            className="
              text-5xl
              font-black
              text-green-400
            "
          >

            {fitnessScore}%

          </h2>

          <p
            className="
              text-zinc-300
              mt-3
              text-lg
            "
          >

            Fitness Score

          </p>

        </div>


        {/* STREAK */}

        <div
          className="
            bg-zinc-900
            border
            border-green-500
            rounded-3xl
            p-8
            text-center
            shadow-lg
            hover:scale-[1.02]
            transition
          "
        >

          <Flame
            size={42}
            className="text-orange-400 mx-auto mb-5"
          />

          <h2
            className="
              text-5xl
              font-black
              text-green-400
            "
          >

            {streak}

          </h2>

          <p
            className="
              text-zinc-300
              mt-3
              text-lg
            "
          >

            Workout Streak

          </p>

        </div>


        {/* WATER */}

        <div
          className="
            bg-zinc-900
            border
            border-green-500
            rounded-3xl
            p-8
            text-center
            shadow-lg
            hover:scale-[1.02]
            transition
          "
        >

          <Droplets
            size={42}
            className="text-cyan-400 mx-auto mb-5"
          />

          <h2
            className="
              text-5xl
              font-black
              text-green-400
            "
          >

            {waterIntake}L

          </h2>

          <p
            className="
              text-zinc-300
              mt-3
              text-lg
            "
          >

            Hydration Today

          </p>

        </div>


        {/* DAILY PROGRESS */}

        <div
          className="
            bg-zinc-900
            border
            border-green-500
            rounded-3xl
            p-8
            text-center
            shadow-lg
            hover:scale-[1.02]
            transition
          "
        >

          <TrendingUp
            size={42}
            className="text-purple-400 mx-auto mb-5"
          />

          <h2
            className="
              text-5xl
              font-black
              text-green-400
            "
          >

            {dailyProgress}%

          </h2>

          <p
            className="
              text-zinc-300
              mt-3
              text-lg
            "
          >

            Daily Progress

          </p>

        </div>

      </section>


      {/* ======================================================
          DAILY STEPS OVERVIEW
      ====================================================== */}

      <section
        className="
          px-8
          mb-14
        "
      >

        <div
          className="
            bg-zinc-900
            border
            border-green-500/20
            rounded-3xl
            p-8
            shadow-2xl
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
              gap-6
              flex-wrap
            "
          >

            <div
              className="
                flex
                items-center
                gap-5
              "
            >

              <div
                className="
                  bg-cyan-500/10
                  p-4
                  rounded-2xl
                "
              >

                <Footprints
                  size={42}
                  className="text-cyan-400"
                />

              </div>


              <div>

                <h2
                  className="
                    text-3xl
                    font-bold
                    text-green-400
                  "
                >

                  Daily Steps

                </h2>


                <p
                  className="
                    text-zinc-400
                    mt-2
                  "
                >

                  Today's activity progress

                </p>

              </div>

            </div>


            <div
              className="text-right"
            >

              <p
                className="
                  text-4xl
                  font-black
                  text-cyan-400
                "
              >

                {stepsToday.toLocaleString()}

              </p>


              <p
                className="
                  text-zinc-400
                "
              >

                /
                {" "}
                {stepGoal.toLocaleString()}
                {" "}
                steps

              </p>

            </div>

          </div>


          {/* STEP PROGRESS */}

          <div className="mt-7">

            <div
              className="
                flex
                justify-between
                mb-3
              "
            >

              <span
                className="text-zinc-400"
              >

                Step Goal Progress

              </span>


              <span
                className="
                  text-cyan-400
                  font-bold
                "
              >

                {stepProgress}%

              </span>

            </div>


            <div
              className="
                w-full
                h-3
                bg-black
                rounded-full
                overflow-hidden
              "
            >

              <div
                className="
                  h-full
                  bg-gradient-to-r
                  from-cyan-400
                  via-green-400
                  to-purple-500
                  rounded-full
                  transition-all
                  duration-700
                "
                style={{
                  width:
                    `${stepProgress}%`
                }}
              />

            </div>

          </div>


          <div
            className="
              mt-6
              flex
              items-center
              justify-between
              gap-4
              flex-wrap
            "
          >

            <p
              className="text-zinc-400"
            >

              {stepsCompleted

                ? "Daily step goal completed!"

                : `${Math.max(
                    0,
                    stepGoal -
                    stepsToday
                  ).toLocaleString()} steps remaining`

              }

            </p>


            <Link
              to="/steps"
              className="
                bg-green-500
                hover:bg-green-600
                text-black
                font-bold
                px-5
                py-3
                rounded-xl
                transition
              "
            >

              Open Steps Tracker

            </Link>

          </div>

        </div>

      </section>


      {/* ======================================================
          AI SMART OVERVIEW
      ====================================================== */}

      <section
        className="
          px-8
          mb-14
        "
      >

        <div
          className="
            bg-zinc-900
            border
            border-green-500/20
            rounded-3xl
            p-8
            shadow-2xl
          "
        >

          <div
            className="
              flex
              items-center
              gap-5
              mb-8
            "
          >

            <Brain
              size={45}
              className="text-green-400"
            />

            <div>

              <h2
                className="
                  text-4xl
                  font-bold
                  text-green-400
                "
              >

                AI Smart Overview

              </h2>


              <p
                className="
                  text-zinc-400
                  mt-2
                  text-lg
                "
              >

                AI-generated performance analysis

              </p>

            </div>

          </div>


          <div
            className="
              grid
              md:grid-cols-2
              xl:grid-cols-4
              gap-6
            "
          >

            {/* WORKOUTS */}

            <div
              className="
                bg-black
                border
                border-zinc-800
                rounded-2xl
                p-6
              "
            >

              <h3
                className="
                  text-2xl
                  font-bold
                  text-green-400
                  mb-3
                "
              >

                Workouts

              </h3>


              <p
                className="
                  text-zinc-300
                  text-lg
                "
              >

                {todayData.workouts}
                {" "}
                sessions completed today

              </p>

            </div>


            {/* CALORIES */}

            <div
              className="
                bg-black
                border
                border-zinc-800
                rounded-2xl
                p-6
              "
            >

              <h3
                className="
                  text-2xl
                  font-bold
                  text-orange-400
                  mb-3
                "
              >

                Calories

              </h3>


              <p
                className="
                  text-zinc-300
                  text-lg
                "
              >

                {todayData.calories}
                {" "}
                calories burned

              </p>

            </div>


            {/* RECOVERY */}

            <div
              className="
                bg-black
                border
                border-zinc-800
                rounded-2xl
                p-6
              "
            >

              <h3
                className="
                  text-2xl
                  font-bold
                  text-purple-400
                  mb-3
                "
              >

                Recovery

              </h3>


              <p
                className="
                  text-zinc-300
                  text-lg
                "
              >

                {todayData.sleep}
                h sleep tracked

              </p>

            </div>


            {/* NUTRITION */}

            <div
              className="
                bg-black
                border
                border-zinc-800
                rounded-2xl
                p-6
              "
            >

              <h3
                className="
                  text-2xl
                  font-bold
                  text-cyan-400
                  mb-3
                "
              >

                Nutrition

              </h3>


              <p
                className="
                  text-zinc-300
                  text-lg
                "
              >

                {todayData.meals}
                {" "}
                meals logged

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ======================================================
          TRACKER CARDS
      ====================================================== */}

      <section
        className="
          px-8
          pb-20
        "
      >

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
          "
        >

          {trackers.map(
            (
              item,
              index
            ) => {

              const progress =
                Math.min(
                  100,
                  Math.max(
                    0,
                    Number(
                      item.progress || 0
                    )
                  )
                )


              const isActive =
                progress > 0


              return (

                <Link
                  key={index}
                  to={item.path}
                  className="
                    group
                    relative
                    bg-zinc-900
                    border
                    border-green-500/20
                    rounded-3xl
                    p-8
                    overflow-hidden
                    hover:scale-[1.02]
                    transition
                    duration-300
                    shadow-lg
                    hover:shadow-green-500/20
                  "
                >

                  {/* GLOW */}

                  <div
                    className="
                      absolute
                      inset-0
                      opacity-0
                      group-hover:opacity-100
                      transition
                      duration-500
                      bg-gradient-to-r
                      from-green-500/10
                      to-transparent
                    "
                  />


                  {/* TOP */}

                  <div
                    className="
                      flex
                      justify-between
                      items-start
                      mb-6
                    "
                  >

                    <div
                      className="
                        text-green-400
                        group-hover:rotate-6
                        transition
                        duration-300
                      "
                    >

                      {item.icon}

                    </div>


                    {isActive ? (

                      <div
                        className="
                          bg-green-500/10
                          text-green-400
                          px-4
                          py-2
                          rounded-xl
                          flex
                          items-center
                          gap-2
                          text-sm
                          font-bold
                        "
                      >

                        <CheckCircle2
                          size={16}
                        />

                        Active

                      </div>

                    ) : (

                      <div
                        className="
                          bg-zinc-800
                          text-zinc-400
                          px-4
                          py-2
                          rounded-xl
                          text-sm
                          font-bold
                        "
                      >

                        Pending

                      </div>

                    )}

                  </div>


                  {/* TITLE */}

                  <h2
                    className="
                      text-3xl
                      font-bold
                      text-green-400
                      mb-4
                    "
                  >

                    {item.title}

                  </h2>


                  {/* DESCRIPTION */}

                  <p
                    className="
                      text-zinc-300
                      text-lg
                      leading-relaxed
                    "
                  >

                    {item.desc}

                  </p>


                  {/* PROGRESS */}

                  <div
                    className="mt-8"
                  >

                    <div
                      className="
                        flex
                        justify-between
                        mb-3
                      "
                    >

                      <span
                        className="text-zinc-400"
                      >

                        Tracker Status

                      </span>


                      <span
                        className="
                          text-green-400
                          font-bold
                        "
                      >

                        {progress}%

                      </span>

                    </div>


                    <div
                      className="
                        w-full
                        h-3
                        bg-black
                        rounded-full
                        overflow-hidden
                      "
                    >

                      <div
                        className="
                          h-full
                          bg-gradient-to-r
                          from-green-400
                          via-cyan-400
                          to-purple-500
                          rounded-full
                          transition-all
                          duration-700
                        "
                        style={{
                          width:
                            `${progress}%`
                        }}
                      />

                    </div>

                  </div>


                  {/* BOTTOM LINE */}

                  <div
                    className="
                      mt-8
                      h-1
                      w-0
                      bg-green-400
                      group-hover:w-full
                      transition-all
                      duration-500
                      rounded-full
                    "
                  />

                </Link>

              )

            }
          )}

        </div>

      </section>

    </div>

  )
}   
