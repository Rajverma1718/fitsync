import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import {
  BellRing,
  Droplets,
  Dumbbell,
  Moon,
  Apple,
  Plus,
  Trash2,
  Clock3,
  Brain,
  CheckCircle2,
  Sparkles,
  TimerReset,
  ShieldCheck
} from "lucide-react"

function Reminders() {

  const [reminders, setReminders] =
    useState([])

  const [history, setHistory] =
    useState([])

  const [customReminder, setCustomReminder] =
    useState({

      title: "",

      time: "",

      type: "Custom"
    })

  // LOAD
  useEffect(() => {

    const savedReminders =
      JSON.parse(
        localStorage.getItem(
          "fitnessReminders"
        )
      ) || [

        {
          id: 1,

          title:
            "Drink Water",

          time: "09:00",

          type:
            "Hydration",

          enabled: true,

          icon:
            "water"
        },

        {
          id: 2,

          title:
            "Workout Session",

          time: "18:00",

          type:
            "Workout",

          enabled: true,

          icon:
            "workout"
        },

        {
          id: 3,

          title:
            "Sleep Reminder",

          time: "23:00",

          type:
            "Recovery",

          enabled: true,

          icon:
            "sleep"
        }
      ]

    setReminders(
      savedReminders
    )

    const savedHistory =
      JSON.parse(
        localStorage.getItem(
          "reminderHistory"
        )
      ) || []

    setHistory(savedHistory)

  }, [])

  // SAVE
  useEffect(() => {

    localStorage.setItem(

      "fitnessReminders",

      JSON.stringify(reminders)
    )

  }, [reminders])

  // SAVE HISTORY
  useEffect(() => {

    localStorage.setItem(

      "reminderHistory",

      JSON.stringify(history)
    )

  }, [history])

  // ICON
  const getIcon = (
    icon
  ) => {

    switch (icon) {

      case "water":

        return (

          <Droplets
            size={28}
            className="text-cyan-400"
          />
        )

      case "workout":

        return (

          <Dumbbell
            size={28}
            className="text-green-400"
          />
        )

      case "sleep":

        return (

          <Moon
            size={28}
            className="text-purple-400"
          />
        )

      case "meal":

        return (

          <Apple
            size={28}
            className="text-red-400"
          />
        )

      default:

        return (

          <BellRing
            size={28}
            className="text-yellow-400"
          />
        )
    }
  }

  // TOGGLE
  const toggleReminder = (
    id
  ) => {

    const updated =
      reminders.map(
        (item) =>

          item.id === id

            ? {
                ...item,
                enabled:
                  !item.enabled
              }

            : item
      )

    setReminders(updated)
  }

  // DELETE
  const deleteReminder = (
    id
  ) => {

    const deleted =
      reminders.find(
        (item) =>
          item.id === id
      )

    if (deleted) {

      setHistory([
        deleted,
        ...history
      ])
    }

    setReminders(

      reminders.filter(
        (item) =>
          item.id !== id
      )
    )
  }

  // ADD REMINDER
  const addReminder = () => {

    if (
      !customReminder.title ||
      !customReminder.time
    ) {

      alert(
        "Fill all fields"
      )

      return
    }

    const newReminder = {

      id: Date.now(),

      title:
        customReminder.title,

      time:
        customReminder.time,

      type:
        customReminder.type,

      enabled: true,

      icon: "custom"
    }

    setReminders([
      newReminder,
      ...reminders
    ])

    setCustomReminder({

      title: "",

      time: "",

      type: "Custom"
    })
  }

  // CLEAR HISTORY
  const clearHistory = () => {

    const confirmDelete =
      window.confirm(
        "Clear reminder history?"
      )

    if (!confirmDelete)
      return

    setHistory([])

    localStorage.removeItem(
      "reminderHistory"
    )
  }

  // AI SUGGESTIONS
  const aiSuggestions = [

    "Drink water every 2 hours for better hydration.",

    "Schedule workouts at fixed times for consistency.",

    "Sleep reminders improve recovery and performance.",

    "Meal reminders help maintain calorie goals.",

    "Consistency in reminders improves streak tracking."
  ]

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
      <div className="pt-32 pb-16 text-center px-6">

        <div className="flex justify-center mb-6">

          <div className="bg-green-500/10 border border-green-500 p-5 rounded-full shadow-[0_0_40px_rgba(34,197,94,0.25)]">

            <BellRing
              size={60}
              className="text-green-400"
            />

          </div>

        </div>

        <h1 className="text-6xl font-bold text-green-400 mb-6">

          Smart Reminder Center

        </h1>

        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto">

          Manage hydration,
          workout, meal and
          sleep reminders with AI suggestions.

        </p>

      </div>

      {/* OVERVIEW */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 mb-14">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <BellRing
            size={42}
            className="text-green-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {reminders.length}

          </h2>

          <p className="text-zinc-400 mt-2">

            Active Reminders

          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <CheckCircle2
            size={42}
            className="text-cyan-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {
              reminders.filter(
                (
                  item
                ) =>
                  item.enabled
              ).length
            }

          </h2>

          <p className="text-zinc-400 mt-2">

            Enabled Reminders

          </p>

        </div>

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center">

          <Clock3
            size={42}
            className="text-yellow-400 mx-auto mb-4"
          />

          <h2 className="text-5xl font-bold text-green-400">

            {history.length}

          </h2>

          <p className="text-zinc-400 mt-2">

            Reminder History

          </p>

        </div>

      </section>

      {/* CREATE */}
      <section className="px-6 mb-16">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex items-center gap-4 mb-10">

            <Plus
              size={40}
              className="text-green-400"
            />

            <h2 className="text-5xl font-bold text-green-400">

              Create Reminder

            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">

            {/* TITLE */}
            <input
              type="text"
              placeholder="Reminder Title"
              value={
                customReminder.title
              }
              onChange={(e) =>
                setCustomReminder({

                  ...customReminder,

                  title:
                    e.target.value
                })
              }
              className="bg-black border border-zinc-800 rounded-2xl p-5 outline-none"
            />

            {/* TIME */}
            <input
              type="time"
              value={
                customReminder.time
              }
              onChange={(e) =>
                setCustomReminder({

                  ...customReminder,

                  time:
                    e.target.value
                })
              }
              className="bg-black border border-zinc-800 rounded-2xl p-5 outline-none"
            />

            {/* TYPE */}
            <select
              value={
                customReminder.type
              }
              onChange={(e) =>
                setCustomReminder({

                  ...customReminder,

                  type:
                    e.target.value
                })
              }
              className="bg-black border border-zinc-800 rounded-2xl p-5 outline-none"
            >

              <option>
                Custom
              </option>

              <option>
                Hydration
              </option>

              <option>
                Workout
              </option>

              <option>
                Recovery
              </option>

              <option>
                Meal
              </option>

            </select>

          </div>

          <button
            onClick={addReminder}
            className="w-full bg-green-500 hover:bg-green-600 py-5 rounded-3xl text-2xl font-bold flex items-center justify-center gap-4 transition hover:scale-[1.01]"
          >

            <Plus size={28} />

            Add Reminder

          </button>

        </div>

      </section>

      {/* LIVE REMINDERS */}
      <section className="px-6 mb-20">

        <div className="flex justify-between items-center mb-10">

          <h2 className="text-5xl font-bold text-green-400">

            Live Reminders

          </h2>

          <button
            onClick={clearHistory}
            className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-2xl font-bold transition"
          >

            Clear History

          </button>

        </div>

        <div className="space-y-6">

          {reminders.map(
            (
              reminder
            ) => (

              <div
                key={
                  reminder.id
                }
                className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 shadow-2xl hover:scale-[1.01] transition"
              >

                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">

                  {/* LEFT */}
                  <div className="flex gap-6">

                    <div className="bg-black p-4 rounded-2xl h-fit">

                      {
                        getIcon(
                          reminder.icon
                        )
                      }

                    </div>

                    <div>

                      <div className="flex items-center gap-4 mb-3">

                        <h2 className="text-3xl font-bold text-green-400">

                          {
                            reminder.title
                          }

                        </h2>

                        {reminder.enabled ? (

                          <div className="bg-green-500 w-3 h-3 rounded-full animate-pulse"></div>

                        ) : (

                          <div className="bg-zinc-700 w-3 h-3 rounded-full"></div>

                        )}

                      </div>

                      <p className="text-zinc-300 text-xl mb-4">

                        {
                          reminder.type
                        }
                        {" "}
                        Reminder

                      </p>

                      <div className="flex items-center gap-4">

                        <span className="bg-black border border-zinc-800 px-4 py-2 rounded-xl text-zinc-400">

                          {
                            reminder.time
                          }

                        </span>

                        <span className={`font-bold ${
                          reminder.enabled

                            ? "text-green-400"

                            : "text-zinc-500"
                        }`}>

                          {
                            reminder.enabled

                              ? "Enabled"

                              : "Disabled"
                          }

                        </span>

                      </div>

                    </div>

                  </div>

                  {/* ACTIONS */}
                  <div className="flex gap-4">

                    <button
                      onClick={() =>
                        toggleReminder(
                          reminder.id
                        )
                      }
                      className={`px-5 py-3 rounded-2xl font-bold transition ${
                        reminder.enabled

                          ? "bg-yellow-500 hover:bg-yellow-600"

                          : "bg-green-500 hover:bg-green-600"
                      }`}
                    >

                      {
                        reminder.enabled

                          ? "Disable"

                          : "Enable"
                      }

                    </button>

                    <button
                      onClick={() =>
                        deleteReminder(
                          reminder.id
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

        </div>

      </section>

      {/* AI SUGGESTIONS */}
      <section className="px-6 mb-20">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex items-center gap-5 mb-8">

            <Brain
              size={50}
              className="text-green-400"
            />

            <div>

              <h2 className="text-5xl font-bold text-green-400">

                AI Reminder Suggestions

              </h2>

              <p className="text-zinc-400 mt-2 text-lg">

                Smart scheduling tips

              </p>

            </div>

          </div>

          <div className="space-y-5">

            {aiSuggestions.map(
              (
                suggestion,
                index
              ) => (

                <div
                  key={index}
                  className="bg-black border border-zinc-800 rounded-2xl p-6 flex items-center gap-5"
                >

                  <Sparkles
                    size={28}
                    className="text-yellow-400"
                  />

                  <p className="text-zinc-300 text-xl">

                    {suggestion}

                  </p>

                </div>
              )
            )}

          </div>

        </div>

      </section>

      {/* HISTORY */}
      <section className="px-6 pb-20">

        <h2 className="text-5xl font-bold text-green-400 mb-10">

          Reminder History

        </h2>

        {history.length === 0 ? (

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center text-zinc-500 text-2xl">

            No deleted reminders yet.

          </div>

        ) : (

          <div className="space-y-5">

            {history.map(
              (
                item,
                index
              ) => (

                <div
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex items-center gap-5"
                >

                  <div className="bg-black p-3 rounded-2xl">

                    {
                      getIcon(
                        item.icon
                      )
                    }

                  </div>

                  <div>

                    <h2 className="text-2xl font-bold text-green-400">

                      {item.title}

                    </h2>

                    <p className="text-zinc-400 mt-2">

                      {item.type}
                      {" "}
                      Reminder

                    </p>

                  </div>

                </div>
              )
            )}

          </div>

        )}

      </section>

    </div>
  )
}

export default Reminders