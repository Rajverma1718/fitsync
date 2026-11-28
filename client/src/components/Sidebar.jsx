function Sidebar() {

  const menus = [
    "Dashboard",
    "Workouts",
    "Nutrition",
    "Sleep",
    "Analytics",
    "AI Coach"
  ]

  return (
    <div className="w-[280px] min-h-screen bg-white/5 border-r border-white/10 p-8 fixed left-0 top-0">

      <h1 className="text-4xl font-bold text-green-400 mb-16">
        FitSync
      </h1>

      <div className="flex flex-col gap-6">

        {menus.map((menu, index) => (
          <button
            key={index}
            className="text-left text-xl bg-black/30 hover:bg-green-500/20 transition-all p-5 rounded-2xl"
          >

            {menu}

          </button>
        ))}

      </div>

    </div>
  )
}

export default Sidebar
