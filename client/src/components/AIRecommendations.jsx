import { useEffect, useState } from "react"

import {
  Brain,
  Dumbbell,
  Apple,
  Droplets,
  Moon,
  Activity,
  AlertCircle,
  Loader2,
  RefreshCw
} from "lucide-react"

import {
  getPersonalizedRecommendations
} from "../utils/personalizedRecommendations"


function AIRecommendations() {

  const [
    recommendations,
    setRecommendations
  ] = useState([])

  const [
    loading,
    setLoading
  ] = useState(true)

  const [
    error,
    setError
  ] = useState("")


  // =========================
  // LOAD PERSONALIZED DATA
  // =========================

  const loadRecommendations = async () => {

    try {

      setLoading(true)
      setError("")

      const response =
        await getPersonalizedRecommendations()

      if (!response?.success) {

        throw new Error(
          response?.message ||
          "Unable to generate personalized recommendations."
        )

      }

      setRecommendations(
        response?.recommendations || []
      )

    } catch (err) {

      console.error(
        "Personalized Recommendation Error:",
        err
      )

      setError(
        err?.message ||
        "Unable to load personalized recommendations."
      )

      setRecommendations([])

    } finally {

      setLoading(false)

    }

  }


  // =========================
  // LOAD ON PAGE OPEN
  // =========================

  useEffect(() => {

    loadRecommendations()

  }, [])


  // =========================
  // CATEGORY ICON
  // =========================

  const getCategoryIcon = (category) => {

    switch (category) {

      case "Workout":

        return (
          <Dumbbell
            size={32}
            className="text-green-400"
          />
        )


      case "Nutrition":

        return (
          <Apple
            size={32}
            className="text-orange-400"
          />
        )


      case "Hydration":

        return (
          <Droplets
            size={32}
            className="text-cyan-400"
          />
        )


      case "Sleep":

      case "Recovery":

      case "Sleep/Recovery":

        return (
          <Moon
            size={32}
            className="text-purple-400"
          />
        )


      case "Daily Action":

        return (
          <Activity
            size={32}
            className="text-yellow-400"
          />
        )


      default:

        return (
          <Brain
            size={32}
            className="text-green-400"
          />
        )

    }

  }


  // =========================
  // PRIORITY STYLE
  // =========================

  const getPriorityClass = (priority) => {

    const value =
      String(priority || "")
        .toLowerCase()


    if (
      value === "high" ||
      value === "urgent"
    ) {

      return (
        "text-red-400 " +
        "bg-red-500/10 " +
        "border-red-500/20"
      )

    }


    if (value === "medium") {

      return (
        "text-yellow-400 " +
        "bg-yellow-500/10 " +
        "border-yellow-500/20"
      )

    }


    return (
      "text-green-400 " +
      "bg-green-500/10 " +
      "border-green-500/20"
    )

  }


  return (

    <div className="px-10 py-24">

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-16">

        <div className="flex-1">

          <h1 className="text-5xl font-bold text-center md:text-left text-green-400">

            AI Recommendations

          </h1>

          <p className="text-gray-400 text-lg text-center md:text-left mt-4">

            Personalized recommendations based on your
            profile, current activity and historical progress.

          </p>

        </div>


        {/* REFRESH BUTTON */}

        <button
          onClick={loadRecommendations}
          disabled={loading}
          className="
            bg-green-500
            hover:bg-green-600
            disabled:opacity-50
            disabled:cursor-not-allowed
            text-black
            font-bold
            px-6
            py-3
            rounded-xl
            flex
            items-center
            justify-center
            gap-2
            transition
          "
        >

          {loading ? (

            <Loader2
              size={20}
              className="animate-spin"
            />

          ) : (

            <RefreshCw
              size={20}
            />

          )}

          Refresh

        </button>

      </div>


      {/* =========================
          LOADING
      ========================= */}

      {loading && (

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-12 text-center">

          <Loader2
            size={48}
            className="text-green-400 animate-spin mx-auto mb-6"
          />

          <h2 className="text-2xl font-bold text-green-400">

            Analyzing Your Fitness Data

          </h2>

          <p className="text-gray-400 mt-3">

            Generating personalized recommendations...

          </p>

        </div>

      )}


      {/* =========================
          ERROR
      ========================= */}

      {!loading && error && (

        <div className="bg-zinc-900 border border-red-500/30 rounded-3xl p-8">

          <div className="flex items-start gap-4">

            <AlertCircle
              size={32}
              className="text-red-400 shrink-0"
            />

            <div>

              <h2 className="text-xl font-bold text-red-400">

                Unable to Generate Recommendations

              </h2>

              <p className="text-gray-400 mt-2">

                {error}

              </p>

              <button
                onClick={loadRecommendations}
                className="
                  mt-5
                  bg-green-500
                  hover:bg-green-600
                  text-black
                  font-bold
                  px-5
                  py-3
                  rounded-xl
                "
              >

                Try Again

              </button>

            </div>

          </div>

        </div>

      )}


      {/* =========================
          NO RECOMMENDATIONS
      ========================= */}

      {!loading &&
        !error &&
        recommendations.length === 0 && (

          <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-12 text-center">

            <Brain
              size={50}
              className="text-green-400 mx-auto mb-5"
            />

            <h2 className="text-2xl font-bold text-green-400">

              Great Progress!

            </h2>

            <p className="text-gray-400 mt-3">

              No additional recommendations are required
              based on your current fitness data.

            </p>

          </div>

        )}


      {/* =========================
          PERSONALIZED CARDS
      ========================= */}

      {!loading &&
        !error &&
        recommendations.length > 0 && (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {recommendations.map(
              (recommendation, index) => {

                const category =
                  recommendation?.category ||
                  "Daily Action"

                const title =
                  recommendation?.title ||
                  "Personalized Recommendation"

                const message =
                  recommendation?.message ||
                  recommendation?.description ||
                  recommendation?.recommendation ||
                  ""

                const priority =
                  recommendation?.priority ||
                  recommendation?.priorityLabel ||
                  "Medium"

                const score =
                  recommendation?.score


                return (

                  <div
                    key={
                      recommendation?.id ||
                      `${category}-${index}`
                    }
                    className="
                      bg-gradient-to-br
                      from-green-500/20
                      to-black
                      border
                      border-green-500/20
                      p-8
                      rounded-3xl
                      hover:border-green-500/40
                      transition
                    "
                  >

                    {/* ICON + PRIORITY */}

                    <div className="flex justify-between items-start mb-6">

                      <div className="bg-black/60 p-4 rounded-2xl">

                        {getCategoryIcon(
                          category
                        )}

                      </div>


                      <span
                        className={`
                          px-3
                          py-2
                          rounded-xl
                          border
                          text-xs
                          font-bold
                          uppercase
                          ${getPriorityClass(priority)}
                        `}
                      >

                        {priority}

                      </span>

                    </div>


                    {/* CATEGORY */}

                    <p className="text-green-400 text-sm font-bold uppercase tracking-wider mb-2">

                      {category}

                    </p>


                    {/* TITLE */}

                    <h2 className="text-2xl font-bold text-white mb-4">

                      {title}

                    </h2>


                    {/* RECOMMENDATION */}

                    <p className="text-gray-300 text-lg leading-relaxed">

                      {message}

                    </p>


                    {/* SCORE */}

                    {typeof score === "number" && (

                      <div className="mt-6 pt-5 border-t border-zinc-800">

                        <div className="flex justify-between mb-2">

                          <span className="text-gray-500 text-sm">

                            Priority Score

                          </span>

                          <span className="text-green-400 font-bold">

                            {Math.round(score)}

                          </span>

                        </div>


                        <div className="h-2 bg-black rounded-full overflow-hidden">

                          <div
                            className="
                              h-full
                              bg-gradient-to-r
                              from-green-400
                              via-cyan-400
                              to-purple-500
                              rounded-full
                            "
                            style={{
                              width:
                                `${Math.min(
                                  100,
                                  Math.max(
                                    0,
                                    Number(score)
                                  )
                                )}%`
                            }}
                          />

                        </div>

                      </div>

                    )}

                  </div>

                )

              }
            )}

          </div>

        )}

    </div>

  )

}


export default AIRecommendations