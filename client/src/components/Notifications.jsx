import Navbar from "../components/Navbar"

function Notifications() {

  const notifications = [
    {
      id: 1,
      icon: "💧",
      title: "Hydration Reminder",
      message: "Drink more water today to reach your daily hydration target."
    },
    {
      id: 2,
      icon: "🔥",
      title: "Workout Reminder",
      message: "Your workout session starts at 6 PM."
    },
    {
      id: 3,
      icon: "😴",
      title: "Sleep Reminder",
      message: "Your sleep target is incomplete. Try to maintain your recommended sleep duration."
    },
    {
      id: 4,
      icon: "🥗",
      title: "Nutrition Reminder",
      message: "Add more protein to your diet to help meet your daily nutrition target."
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <Navbar />

      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl" />

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      </div>

      {/* Main Content */}
      <main className="pt-32 pb-20 px-6">

        {/* Header */}
        <div className="text-center mb-14">

          <div className="flex justify-center mb-6">

            <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">

              <span className="text-4xl">
                🔔
              </span>

            </div>

          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-green-400">

            Notifications

          </h1>

          <p className="text-zinc-400 text-lg mt-4">

            Stay updated with your fitness activities and daily goals.

          </p>

        </div>


        {/* Notifications List */}
        <div className="max-w-4xl mx-auto space-y-5">

          {notifications.map((notification) => (

            <div
              key={notification.id}
              className="bg-zinc-900/80 border border-green-500/20 rounded-3xl p-6 md:p-7 backdrop-blur-xl hover:border-green-500/40 hover:scale-[1.01] transition-all duration-300 shadow-xl"
            >

              <div className="flex items-start gap-5">

                {/* Icon */}
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">

                  <span className="text-2xl">
                    {notification.icon}
                  </span>

                </div>


                {/* Content */}
                <div className="flex-1">

                  <h2 className="text-xl md:text-2xl font-bold text-white mb-2">

                    {notification.title}

                  </h2>

                  <p className="text-zinc-400 text-base md:text-lg leading-relaxed">

                    {notification.message}

                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>


        {/* Empty-state safety */}
        {notifications.length === 0 && (

          <div className="max-w-4xl mx-auto text-center bg-zinc-900 border border-zinc-800 rounded-3xl p-10">

            <p className="text-zinc-400 text-xl">

              No notifications available.

            </p>

          </div>

        )}

      </main>

    </div>
  )
}

export default Notifications