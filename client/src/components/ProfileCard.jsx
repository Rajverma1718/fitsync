function ProfileCard() {

  return (
    <div className="px-10 py-24">

      <h1 className="text-5xl font-bold text-center text-green-400 mb-16">
        User Profile
      </h1>

      <div className="max-w-3xl mx-auto bg-white/10 border border-white/10 p-10 rounded-3xl backdrop-blur-xl shadow-[0_0_40px_rgba(34,197,94,0.15)]">

        <div className="flex flex-col items-center text-center">

          <div className="w-32 h-32 rounded-full bg-green-500 flex items-center justify-center text-5xl font-bold">
            R
          </div>

          <h2 className="text-4xl font-bold text-green-400 mt-8">
            Raj Verma
          </h2>

          <p className="text-gray-400 text-xl mt-2">
            AI Fitness Enthusiast
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">

          <div className="bg-black/30 border border-gray-700 p-6 rounded-2xl text-center">

            <h3 className="text-3xl font-bold text-green-400">
              66kg
            </h3>

            <p className="text-gray-400 mt-2">
              Weight
            </p>

          </div>

          <div className="bg-black/30 border border-gray-700 p-6 rounded-2xl text-center">

            <h3 className="text-3xl font-bold text-green-400">
              22
            </h3>

            <p className="text-gray-400 mt-2">
              Age
            </p>

          </div>

          <div className="bg-black/30 border border-gray-700 p-6 rounded-2xl text-center">

            <h3 className="text-3xl font-bold text-green-400">
              Gain
            </h3>

            <p className="text-gray-400 mt-2">
              Goal
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default ProfileCard