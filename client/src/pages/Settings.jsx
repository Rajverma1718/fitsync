import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import {
  Settings as SettingsIcon,
  Bell,
  Moon,
  Brain,
  Droplets,
  Trash2,
  Download,
  Save,
  ShieldCheck,
  Database
} from "lucide-react"

function Settings() {

  const [settings, setSettings] =
    useState({

      notifications: true,

      hydrationReminder: true,

      sleepReminder: true,

      aiCoach: true,

      darkMode: true,

      analyticsTracking: true
    })

  // LOAD SETTINGS
  useEffect(() => {

    const savedSettings =
      JSON.parse(
        localStorage.getItem(
          "fitnessSettings"
        )
      )

    if (savedSettings) {

      setSettings(savedSettings)
    }

  }, [])

  // HANDLE TOGGLE
  const toggleSetting = (
    key
  ) => {

    setSettings((prev) => ({

      ...prev,

      [key]:
        !prev[key]
    }))
  }

  // SAVE SETTINGS
  const saveSettings = () => {

    localStorage.setItem(

      "fitnessSettings",

      JSON.stringify(settings)
    )

    alert(
      "Settings Saved Successfully 🚀"
    )

    // LIVE UPDATE
    window.dispatchEvent(
      new Event("storage")
    )
  }

  // RESET FITNESS DATA
  const resetFitnessData =
    () => {

      const confirmReset =
        window.confirm(

          "Are you sure you want to reset all fitness data?"
        )

      if (!confirmReset)
        return

      localStorage.removeItem(
        "dailyFitnessData"
      )

      localStorage.removeItem(
        "waterIntake"
      )

      localStorage.removeItem(
        "sleepLogs"
      )

      alert(
        "Fitness Data Reset Successfully"
      )

      window.dispatchEvent(
        new Event("storage")
      )
    }

  // RESET ACHIEVEMENTS
  const resetAchievements =
    () => {

      const confirmReset =
        window.confirm(

          "Reset achievements and streaks?"
        )

      if (!confirmReset)
        return

      localStorage.removeItem(
        "dailyFitnessData"
      )

      alert(
        "Achievements Reset Successfully"
      )

      window.dispatchEvent(
        new Event("storage")
      )
    }

  // EXPORT DATA
  const exportData = () => {

    const data = {

      dailyFitnessData:
        JSON.parse(
          localStorage.getItem(
            "dailyFitnessData"
          )
        ) || [],

      sleepLogs:
        JSON.parse(
          localStorage.getItem(
            "sleepLogs"
          )
        ) || [],

      fitnessProfile:
        JSON.parse(
          localStorage.getItem(
            "fitnessProfile"
          )
        ) || {},

      settings
    }

    const blob =
      new Blob(
        [
          JSON.stringify(
            data,
            null,
            2
          )
        ],
        {
          type:
            "application/json"
        }
      )

    const url =
      URL.createObjectURL(blob)

    const a =
      document.createElement("a")

    a.href = url

    a.download =
      "FitSync-Backup.json"

    a.click()

    URL.revokeObjectURL(url)
  }

  // SETTING CARD
  const SettingCard = ({
    icon,
    title,
    description,
    value,
    onClick
  }) => (

    <div className="bg-black border border-zinc-800 rounded-3xl p-6 flex items-center justify-between">

      <div className="flex items-center gap-5">

        <div className="bg-zinc-900 p-4 rounded-2xl">

          {icon}

        </div>

        <div>

          <h2 className="text-2xl font-bold text-green-400">

            {title}

          </h2>

          <p className="text-zinc-400 mt-1">

            {description}

          </p>

        </div>

      </div>

      {/* TOGGLE */}
      <button
        onClick={onClick}
        className={`w-20 h-10 rounded-full transition duration-300 flex items-center px-1 ${
          value
            ? "bg-green-500 justify-end"
            : "bg-zinc-700 justify-start"
        }`}
      >

        <div className="w-8 h-8 rounded-full bg-white"></div>

      </button>

    </div>
  )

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

            <SettingsIcon
              size={60}
              className="text-green-400"
            />

          </div>

        </div>

        <h1 className="text-6xl font-bold text-green-400 mb-6">

          Settings

        </h1>

        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto">

      Customize your FitSync
          experience, reminders and
          app preferences.

        </p>

      </div>

      {/* SETTINGS */}
      <section className="grid lg:grid-cols-2 gap-8 px-6 pb-20">

        {/* LEFT */}
        <div className="space-y-6">

          <SettingCard
            icon={
              <Bell
                size={34}
                className="text-yellow-400"
              />
            }
            title="Notifications"
            description="Enable app notifications and alerts."
            value={
              settings.notifications
            }
            onClick={() =>
              toggleSetting(
                "notifications"
              )
            }
          />

          <SettingCard
            icon={
              <Droplets
                size={34}
                className="text-cyan-400"
              />
            }
            title="Hydration Reminder"
            description="Receive water intake reminders."
            value={
              settings.hydrationReminder
            }
            onClick={() =>
              toggleSetting(
                "hydrationReminder"
              )
            }
          />

          <SettingCard
            icon={
              <Moon
                size={34}
                className="text-purple-400"
              />
            }
            title="Sleep Reminder"
            description="Sleep tracking and bedtime reminders."
            value={
              settings.sleepReminder
            }
            onClick={() =>
              toggleSetting(
                "sleepReminder"
              )
            }
          />

          <SettingCard
            icon={
              <Brain
                size={34}
                className="text-green-400"
              />
            }
            title="AI Coach"
            description="Enable smart AI recommendations."
            value={
              settings.aiCoach
            }
            onClick={() =>
              toggleSetting(
                "aiCoach"
              )
            }
          />

          <SettingCard
            icon={
              <Moon
                size={34}
                className="text-white"
              />
            }
            title="Dark Mode"
            description="Premium dark UI experience."
            value={
              settings.darkMode
            }
            onClick={() =>
              toggleSetting(
                "darkMode"
              )
            }
          />

          <SettingCard
            icon={
              <ShieldCheck
                size={34}
                className="text-pink-400"
              />
            }
            title="Analytics Tracking"
            description="Enable analytics and progress tracking."
            value={
              settings.analyticsTracking
            }
            onClick={() =>
              toggleSetting(
                "analyticsTracking"
              )
            }
          />

        </div>

        {/* RIGHT */}
        <div className="space-y-8">

          {/* SAVE */}
          <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

            <h2 className="text-4xl font-bold text-green-400 mb-8">

              Save Settings

            </h2>

            <button
              onClick={saveSettings}
              className="w-full bg-green-500 hover:bg-green-600 py-5 rounded-2xl text-2xl font-bold flex items-center justify-center gap-3 transition"
            >

              <Save size={28} />

              Save Preferences

            </button>

          </div>

          {/* EXPORT */}
          <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">

            <h2 className="text-4xl font-bold text-green-400 mb-8">

              Export Data

            </h2>

            <button
              onClick={exportData}
              className="w-full bg-cyan-500 hover:bg-cyan-600 py-5 rounded-2xl text-2xl font-bold flex items-center justify-center gap-3 transition"
            >

              <Download size={28} />

              Export Backup

            </button>

          </div>

          {/* RESET FITNESS */}
          <div className="bg-zinc-900 border border-red-500/20 rounded-3xl p-8">

            <div className="flex items-center gap-4 mb-6">

              <Database
                size={36}
                className="text-red-400"
              />

              <h2 className="text-4xl font-bold text-red-400">

                Reset Fitness Data

              </h2>

            </div>

            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">

              Remove workouts, water,
              sleep and nutrition tracking data.

            </p>

            <button
              onClick={resetFitnessData}
              className="w-full bg-red-500 hover:bg-red-600 py-5 rounded-2xl text-2xl font-bold flex items-center justify-center gap-3 transition"
            >

              <Trash2 size={28} />

              Reset Data

            </button>

          </div>

          {/* RESET ACHIEVEMENTS */}
          <div className="bg-zinc-900 border border-yellow-500/20 rounded-3xl p-8">

            <h2 className="text-4xl font-bold text-yellow-400 mb-6">

              Reset Achievements

            </h2>

            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">

              Reset streaks, badges and
              achievement progress.

            </p>

            <button
              onClick={
                resetAchievements
              }
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-5 rounded-2xl text-2xl font-bold flex items-center justify-center gap-3 transition"
            >

              <Trash2 size={28} />

              Reset Achievements

            </button>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Settings
