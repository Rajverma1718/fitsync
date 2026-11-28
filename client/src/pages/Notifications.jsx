import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import {
  Bell,
  Droplets,
  Dumbbell,
  Moon,
  Trophy,
  Brain,
  Flame,
  CheckCircle2,
  Trash2,
  Sparkles,
  Clock3,
  ShieldCheck
} from "lucide-react"


function Notifications() {

  // ============================================================
  // STATE
  // ============================================================

  const [notifications, setNotifications] =
    useState([])

  const [history, setHistory] =
    useState([])


  // ============================================================
  // FITNESS INFORMATION
  // ============================================================

  const [fitnessScore, setFitnessScore] =
    useState(0)

  const [streak, setStreak] =
    useState(0)

  const [fitnessLevel, setFitnessLevel] =
    useState("Beginner")


  // ============================================================
  // LOAD BASIC FITNESS DATA SAFELY
  // ============================================================

  useEffect(() => {

    try {

      // Fitness score
      const savedScore =
        localStorage.getItem(
          "fitnessScore"
        )

      if (savedScore) {

        const numericScore =
          Number(savedScore)

        if (
          Number.isFinite(
            numericScore
          )
        ) {

          setFitnessScore(
            numericScore
          )

        }

      }


      // Workout streak
      const savedStreak =
        localStorage.getItem(
          "workoutStreak"
        )

      if (savedStreak) {

        const numericStreak =
          Number(savedStreak)

        if (
          Number.isFinite(
            numericStreak
          )
        ) {

          setStreak(
            numericStreak
          )

        }

      }


      // Fitness level
      const savedLevel =
        localStorage.getItem(
          "fitnessLevel"
        )

      if (savedLevel) {

        setFitnessLevel(
          savedLevel
        )

      }

    }

    catch (error) {

      console.error(
        "Failed to load fitness information:",
        error
      )

    }

  }, [])


  // ============================================================
  // LOAD NOTIFICATION HISTORY
  // ============================================================

  useEffect(() => {

    try {

      const savedHistory =
        localStorage.getItem(
          "notificationHistory"
        )


      if (
        savedHistory
      ) {

        const parsedHistory =
          JSON.parse(
            savedHistory
          )


        if (
          Array.isArray(
            parsedHistory
          )
        ) {

          setHistory(
            parsedHistory
          )

        }

      }

    }

    catch (error) {

      console.error(
        "Failed to load notification history:",
        error
      )

      setHistory([])

    }

  }, [])


  // ============================================================
  // SAVE NOTIFICATION HISTORY
  // ============================================================

  useEffect(() => {

    try {

      localStorage.setItem(
        "notificationHistory",
        JSON.stringify(history)
      )

    }

    catch (error) {

      console.error(
        "Failed to save notification history:",
        error
      )

    }

  }, [history])


  // ============================================================
  // GENERATE NOTIFICATIONS
  // ============================================================

  useEffect(() => {

    const generatedNotifications = []


    // ==========================================================
    // HYDRATION
    // ==========================================================

    generatedNotifications.push({

      id: 1,

      type: "Hydration",

      icon: "water",

      title:
        "Hydration Reminder",

      message:
        "Your daily hydration target should be completed consistently. Drink more water throughout the day.",

      color:
        "border-cyan-500/20",

      time:
        "Today",

      read: false

    })


    // ==========================================================
    // WORKOUT
    // ==========================================================

    generatedNotifications.push({

      id: 2,

      type: "Workout",

      icon: "workout",

      title:
        "Workout Reminder",

      message:
        "Stay consistent with your workout routine and complete your planned physical activity today.",

      color:
        "border-green-500/20",

      time:
        "Today",

      read: false

    })


    // ==========================================================
    // SLEEP
    // ==========================================================

    generatedNotifications.push({

      id: 3,

      type: "Recovery",

      icon: "sleep",

      title:
        "Recovery Alert",

      message:
        "Maintain your recommended sleep duration to support recovery and daily performance.",

      color:
        "border-purple-500/20",

      time:
        "Today",

      read: false

    })


    // ==========================================================
    // STREAK
    // ==========================================================

    generatedNotifications.push({

      id: 4,

      type: "Achievement",

      icon: "streak",

      title:
        "Workout Streak",

      message:
        `You currently have a ${streak} day workout streak. Keep going and maintain your consistency.`,

      color:
        "border-orange-500/20",

      time:
        "Today",

      read: false

    })


    // ==========================================================
    // FITNESS LEVEL
    // ==========================================================

    generatedNotifications.push({

      id: 5,

      type: "Fitness",

      icon: "fitness",

      title:
        "Fitness Level",

      message:
        `Your current fitness level is ${fitnessLevel}. Continue tracking your activities to improve your performance.`,

      color:
        "border-yellow-500/20",

      time:
        "Today",

      read: false

    })


    // ==========================================================
    // AI PERFORMANCE
    // ==========================================================

    let aiMessage =
      "Improve hydration, sleep and workout consistency for better overall performance."


    if (
      fitnessScore >= 80
    ) {

      aiMessage =
        "Excellent consistency detected. Keep maintaining your current fitness habits and progress."

    }

    else if (
      fitnessScore >= 60
    ) {

      aiMessage =
        "Good progress detected. Continue improving hydration, recovery and daily physical activity."

    }

    else if (
      fitnessScore >= 40
    ) {

      aiMessage =
        "Moderate performance detected. Focus on consistent workouts, daily activity and better recovery."

    }


    generatedNotifications.push({

      id: 6,

      type: "AI Coach",

      icon: "brain",

      title:
        "AI Performance Insight",

      message:
        aiMessage,

      color:
        "border-pink-500/20",

      time:
        "Today",

      read: false

    })


    // ==========================================================
    // ACHIEVEMENT
    // ==========================================================

    if (
      streak >= 7
    ) {

      generatedNotifications.push({

        id: 7,

        type: "Achievement",

        icon: "achievement",

        title:
          "Achievement Unlocked",

        message:
          "Great consistency! You have maintained a workout streak of at least 7 days.",

        color:
          "border-yellow-500/20",

        time:
          "Today",

        read: false

      })

    }


    // ==========================================================
    // SET NOTIFICATIONS
    // ==========================================================

    setNotifications(
      generatedNotifications
    )

  }, [
    fitnessScore,
    streak,
    fitnessLevel
  ])


  // ============================================================
  // ICON RENDERER
  // ============================================================

  const renderIcon = (
    type
  ) => {

    if (
      type === "water"
    ) {

      return (
        <Droplets
          size={28}
          className="text-cyan-400"
        />
      )

    }


    if (
      type === "workout"
    ) {

      return (
        <Dumbbell
          size={28}
          className="text-green-400"
        />
      )

    }


    if (
      type === "sleep"
    ) {

      return (
        <Moon
          size={28}
          className="text-purple-400"
        />
      )

    }


    if (
      type === "streak"
    ) {

      return (
        <Flame
          size={28}
          className="text-orange-400"
        />
      )

    }


    if (
      type === "fitness"
    ) {

      return (
        <ShieldCheck
          size={28}
          className="text-yellow-400"
        />
      )

    }


    if (
      type === "brain"
    ) {

      return (
        <Brain
          size={28}
          className="text-pink-400"
        />
      )

    }


    if (
      type === "achievement"
    ) {

      return (
        <Trophy
          size={28}
          className="text-yellow-400"
        />
      )

    }


    return (
      <Bell
        size={28}
        className="text-green-400"
      />
    )

  }


  // ============================================================
  // MARK AS READ
  // ============================================================

  const markAsRead = (
    id
  ) => {

    setNotifications(
      current =>
        current.map(
          item =>

            item.id === id

              ? {
                  ...item,
                  read: true
                }

              : item
        )
    )

  }


  // ============================================================
  // DELETE NOTIFICATION
  // ============================================================

  const deleteNotification = (
    id
  ) => {

    const deleted =
      notifications.find(
        item =>
          item.id === id
      )


    if (
      !deleted
    ) {

      return

    }


    setHistory(
      current => [
        {
          ...deleted,
          icon: deleted.icon
        },
        ...current
      ]
    )


    setNotifications(
      current =>
        current.filter(
          item =>
            item.id !== id
        )
    )

  }


  // ============================================================
  // CLEAR HISTORY
  // ============================================================

  const clearHistory = () => {

    const confirmed =
      window.confirm(
        "Clear notification history?"
      )


    if (
      !confirmed
    ) {

      return

    }


    setHistory([])

    try {

      localStorage.removeItem(
        "notificationHistory"
      )

    }

    catch (error) {

      console.error(
        "Failed to clear notification history:",
        error
      )

    }

  }


  // ============================================================
  // UNREAD COUNT
  // ============================================================

  const unreadCount =
    notifications.filter(
      item =>
        !item.read
    ).length


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">


      {/* ========================================================
          BACKGROUND
      ======================================================== */}

      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute top-10 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl" />

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      </div>


      {/* ========================================================
          NAVBAR
      ======================================================== */}

      <Navbar />


      {/* ========================================================
          HEADER
      ======================================================== */}

      <div className="pt-32 pb-16 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full shadow-[0_0_40px_rgba(34,197,94,0.25)]">

            <Bell
              size={60}
              className="text-green-400"
            />

          </div>

        </div>


        <h1 className="text-5xl md:text-6xl font-bold text-green-400 mb-6">

          Smart Notifications

        </h1>


        <p className="text-zinc-400 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">

          AI-powered reminders, alerts and achievement notifications.

        </p>

      </div>


      {/* ========================================================
          OVERVIEW
      ======================================================== */}

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 mb-14">


        {/* TOTAL */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center shadow-xl">

          <Bell
            size={42}
            className="text-green-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {notifications.length}

          </h2>

          <p className="text-zinc-400 mt-2">

            Total Notifications

          </p>

        </div>


        {/* UNREAD */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center shadow-xl">

          <Sparkles
            size={42}
            className="text-yellow-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {unreadCount}

          </h2>

          <p className="text-zinc-400 mt-2">

            Unread Alerts

          </p>

        </div>


        {/* HISTORY */}

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center shadow-xl">

          <Clock3
            size={42}
            className="text-cyan-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {history.length}

          </h2>

          <p className="text-zinc-400 mt-2">

            Notification History

          </p>

        </div>

      </section>


      {/* ========================================================
          FITNESS SNAPSHOT
      ======================================================== */}

      <section className="px-6 mb-14">

        <div className="max-w-6xl mx-auto bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

          <div className="flex items-center gap-4 mb-8">

            <ShieldCheck
              size={40}
              className="text-green-400"
            />

            <div>

              <h2 className="text-3xl font-bold text-green-400">

                Fitness Snapshot

              </h2>

              <p className="text-zinc-400">

                Current performance information

              </p>

            </div>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-500 mb-2">

                Fitness Score

              </p>

              <p className="text-4xl font-bold text-green-400">

                {fitnessScore}%

              </p>

            </div>


            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-500 mb-2">

                Workout Streak

              </p>

              <p className="text-4xl font-bold text-orange-400">

                {streak}

                {" "}

                days

              </p>

            </div>


            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-500 mb-2">

                Fitness Level

              </p>

              <p className="text-4xl font-bold text-yellow-400">

                {fitnessLevel}

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          LIVE NOTIFICATIONS
      ======================================================== */}

      <section className="px-6 mb-20">

        <div className="max-w-6xl mx-auto">

          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-10">

            <div>

              <h2 className="text-4xl md:text-5xl font-bold text-green-400">

                Live Notifications

              </h2>

              <p className="text-zinc-500 mt-2">

                Your current fitness reminders and alerts

              </p>

            </div>


            <button
              onClick={clearHistory}
              className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-2xl font-bold transition"
            >

              Clear History

            </button>

          </div>


          <div className="space-y-6">

            {notifications.map(
              notification => (

                <div
                  key={notification.id}
                  className={`bg-zinc-900 border ${notification.color} rounded-3xl p-8 shadow-2xl transition hover:scale-[1.01] ${
                    notification.read
                      ? "opacity-60"
                      : ""
                  }`}
                >

                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">


                    {/* LEFT */}

                    <div className="flex gap-6">

                      <div className="bg-black p-4 rounded-2xl h-fit">

                        {renderIcon(
                          notification.icon
                        )}

                      </div>


                      <div>

                        <div className="flex items-center gap-4 mb-3">

                          <h2 className="text-2xl md:text-3xl font-bold text-green-400">

                            {notification.title}

                          </h2>


                          {!notification.read && (

                            <div className="bg-green-500 w-3 h-3 rounded-full animate-pulse" />

                          )}

                        </div>


                        <p className="text-zinc-300 text-lg md:text-xl leading-relaxed mb-4">

                          {notification.message}

                        </p>


                        <div className="flex flex-wrap items-center gap-3">

                          <span className="bg-black border border-zinc-800 px-4 py-2 rounded-xl text-zinc-400">

                            {notification.type}

                          </span>


                          <span className="text-zinc-500">

                            {notification.time}

                          </span>

                        </div>

                      </div>

                    </div>


                    {/* ACTIONS */}

                    <div className="flex flex-wrap gap-4">

                      {!notification.read && (

                        <button
                          onClick={() =>
                            markAsRead(
                              notification.id
                            )
                          }
                          className="bg-green-500 hover:bg-green-600 px-5 py-3 rounded-2xl font-bold flex items-center gap-3 transition"
                        >

                          <CheckCircle2
                            size={22}
                          />

                          Mark Read

                        </button>

                      )}


                      <button
                        onClick={() =>
                          deleteNotification(
                            notification.id
                          )
                        }
                        className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-2xl font-bold flex items-center gap-3 transition"
                      >

                        <Trash2
                          size={22}
                        />

                        Delete

                      </button>

                    </div>

                  </div>

                </div>

              )
            )}


            {notifications.length === 0 && (

              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-12 text-center">

                <Bell
                  size={50}
                  className="text-zinc-600 mx-auto mb-5"
                />

                <p className="text-zinc-400 text-xl">

                  No notifications available.

                </p>

              </div>

            )}

          </div>

        </div>

      </section>


      {/* ========================================================
          NOTIFICATION HISTORY
      ======================================================== */}

      <section className="px-6 pb-20">

        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl md:text-5xl font-bold text-green-400 mb-10">

            Notification History

          </h2>


          {history.length === 0 ? (

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">

              <Clock3
                size={48}
                className="text-zinc-600 mx-auto mb-5"
              />

              <p className="text-zinc-500 text-xl">

                No deleted notifications yet.

              </p>

            </div>

          ) : (

            <div className="space-y-5">

              {history.map(
                (
                  item,
                  index
                ) => (

                  <div
                    key={`${item.id}-${index}`}
                    className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex items-center gap-5"
                  >

                    <div className="bg-black p-3 rounded-2xl">

                      {renderIcon(
                        item.icon
                      )}

                    </div>


                    <div>

                      <h2 className="text-2xl font-bold text-green-400">

                        {item.title}

                      </h2>


                      <p className="text-zinc-400 mt-2">

                        {item.message}

                      </p>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </div>

      </section>


    </div>
  )
}


export default Notifications