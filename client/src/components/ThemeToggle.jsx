import { useState } from "react"

function ThemeToggle() {

  const [darkMode, setDarkMode] = useState(true)

  return (
    <div className={darkMode ? "bg-black text-white px-10 py-24" : "bg-white text-black px-10 py-24"}>

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        Theme Toggle
      </h1>

      <div className="max-w-2xl mx-auto text-center">

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-green-500 hover:bg-green-600 px-10 py-5 rounded-2xl text-2xl transition-all"
        >

          Switch Theme

        </button>

        <p className="mt-10 text-2xl">

          Current Theme:
          {" "}
          <span className="text-green-400 font-bold">
            {darkMode ? "Dark" : "Light"}
          </span>

        </p>

      </div>

    </div>
  )
}

export default ThemeToggle