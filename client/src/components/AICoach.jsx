import { useEffect, useState } from "react"

import {
  Brain,
  Dumbbell,
  Apple,
  Droplets,
  Moon,
  Activity,
  Loader2,
  RefreshCw,
  AlertCircle
} from "lucide-react"

import {
  getPersonalizedRecommendations
} from "../utils/personalizedRecommendations"


function AICoach() {

  const [
    insights,
    setInsights
  ] = useState([])

  const [
    loading,
    setLoading
  ] = useState(true)

  const [
    error,
    setError
  ] = useState("")


  // ==========================================================
  // LOAD PERSONALIZED AI INSIGHTS
  // ==========================================================

  const loadInsights = async () => {

    try {

      setLoading(true)

      setError("")

      const response =
        await getPersonalizedRecommendations()


      if (
        !response ||
        response.success !== true
      ) {

        throw new Error(
          response?.error ||
          response?.message ||
          "Unable to generate AI insights."
        )

      }


      const recommendations =
        Array.isArray(
          response.recommendations
        )
          ? response.recommendations
          : []


      // --------------------------------------------------------
      // Use the highest-priority recommendations as AI Insights
      // --------------------------------------------------------

      const priorityRank = {

        high: 3,

        urgent: 3,

        medium: 2,

        low: 1

      }


      const sortedRecommendations =
        [...recommendations]
          .sort(
            (a, b) => {

              const priorityA =
                priorityRank[
                  String(
                    a?.priority || ""
                  ).toLowerCase()
                ] || 0


              const priorityB =
                priorityRank[
                  String(
                    b?.priority || ""
                  ).toLowerCase()
                ] || 0


              if (
                priorityB !== priorityA
              ) {

                return (
                  priorityB -
                  priorityA
                )

              }


              return (
                Number(
                  b?.score || 0
                ) -
                Number(
                  a?.score || 0
                )
              )

            }
          )


      setInsights(
        sortedRecommendations.slice(
          0,
          4
        )
      )

    }

    catch (err) {

      console.error(
        "AI Coach Insights Error:",
        err
      )


      setError(
        err?.message ||
        "Unable to load AI Coach Insights."
      )


      setInsights([])

    }

    finally {

      setLoading(false)

    }

  }


  // ==========================================================
  // LOAD ON COMPONENT OPEN
  // ==========================================================

  useEffect(() => {

    loadInsights()

  }, [])


  // ==========================================================
  // CATEGORY ICON
  // ==========================================================

  const getCategoryIcon =
    (category) => {

      switch (
        String(
          category || ""
        )
          .trim()
          .toLowerCase()
      ) {

        case "workout":

          return (
            <Dumbbell
              size={32}
              className="text-green-400"
            />
          )


        case "nutrition":

          return (
            <Apple
              size={32}
              className="text-orange-400"
            />
          )


        case "hydration":

          return (
            <Droplets
              size={32}
              className="text-cyan-400"
            />
          )


        case "sleep":

        case "recovery":

        case "sleep/recovery":

          return (
            <Moon
              size={32}
              className="text-purple-400"
            />
          )


        case "daily steps":

        case "steps":

          return (
            <Activity
              size={32}
              className="text-cyan-400"
            />
          )


        case "daily action":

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


  // ==========================================================
  // PRIORITY STYLE
  // ==========================================================

  const getPriorityClass =
    (priority) => {

      const value =
        String(
          priority || ""
        )
          .trim()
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


      if (
        value === "medium"
      ) {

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


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8">


      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="flex items-center justify-between gap-4 mb-8">

        <div className="flex items-center gap-4">

          <div className="bg-green-500/10 p-3 rounded-2xl">

            <Brain
              size={38}
              className="text-green-400"
            />

          </div>


          <div>

            <h2 className="text-3xl font-bold text-green-400">

              AI Coach Insights

            </h2>

            <p className="text-gray-400 mt-1">

              Your highest-priority personalized insights

            </p>

          </div>

        </div>


        {/* REFRESH */}

        <button
          onClick={loadInsights}
          disabled={loading}
          title="Refresh AI insights"
          className="
            bg-green-500
            hover:bg-green-600
            disabled:opacity-50
            disabled:cursor-not-allowed
            text-black
            p-3
            rounded-xl
            transition
          "
        >

          {loading ? (

            <Loader2
              size={22}
              className="animate-spin"
            />

          ) : (

            <RefreshCw
              size={22}
            />

          )}

        </button>

      </div>


      {/* ======================================================
          LOADING
      ====================================================== */}

      {loading && (

        <div className="py-12 text-center">

          <Loader2
            size={42}
            className="text-green-400 animate-spin mx-auto mb-5"
          />

          <h3 className="text-xl font-bold text-green-400">

            Analyzing Your Data

          </h3>

          <p className="text-gray-400 mt-2">

            Generating personalized AI insights...

          </p>

        </div>

      )}


      {/* ======================================================
          ERROR
      ====================================================== */}

      {!loading && error && (

        <div className="bg-black border border-red-500/30 rounded-2xl p-6">

          <div className="flex items-start gap-4">

            <AlertCircle
              size={28}
              className="text-red-400 shrink-0"
            />

            <div>

              <h3 className="text-lg font-bold text-red-400">

                Unable to Load AI Insights

              </h3>

              <p className="text-gray-400 mt-2">

                {error}

              </p>


              <button
                onClick={loadInsights}
                className="
                  mt-4
                  bg-green-500
                  hover:bg-green-600
                  text-black
                  font-bold
                  px-5
                  py-2
                  rounded-xl
                "
              >

                Try Again

              </button>

            </div>

          </div>

        </div>

      )}


      {/* ======================================================
          NO INSIGHTS
      ====================================================== */}

      {!loading &&
        !error &&
        insights.length === 0 && (

          <div className="bg-black border border-zinc-800 rounded-2xl p-8 text-center">

            <Brain
              size={42}
              className="text-green-400 mx-auto mb-4"
            />

            <h3 className="text-xl font-bold text-green-400">

              Great Progress!

            </h3>

            <p className="text-gray-400 mt-2">

              No additional high-priority insights
              are required based on your current data.

            </p>

          </div>

        )}


      {/* ======================================================
          AI INSIGHT CARDS
      ====================================================== */}

      {!loading &&
        !error &&
        insights.length > 0 && (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {insights.map(
              (
                insight,
                index
              ) => {

                const category =
                  insight?.category ||
                  "Daily Action"


                const title =
                  insight?.title ||
                  "Personalized AI Insight"


                const message =
                  insight?.message ||
                  insight?.description ||
                  insight?.recommendation ||
                  ""


                const action =
                  insight?.action ||
                  ""


                const priority =
                  insight?.priority ||
                  "Medium"


                const score =
                  Number(
                    insight?.score || 0
                  )


                return (

                  <div
                    key={
                      insight?.id ||
                      `${category}-${index}`
                    }
                    className="
                      bg-gradient-to-br
                      from-green-500/20
                      to-black
                      border
                      border-green-500/20
                      p-6
                      rounded-3xl
                      hover:border-green-500/40
                      transition-all
                    "
                  >


                    {/* ICON + PRIORITY */}

                    <div className="flex justify-between items-start mb-5">

                      <div className="bg-black/60 p-3 rounded-2xl">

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
                          ${getPriorityClass(
                            priority
                          )}
                        `}
                      >

                        {priority}

                      </span>

                    </div>


                    {/* CATEGORY */}

                    <p className="text-green-400 text-xs font-bold uppercase tracking-wider mb-2">

                      {category}

                    </p>


                    {/* TITLE */}

                    <h3 className="text-xl font-bold text-white mb-3">

                      {title}

                    </h3>


                    {/* MESSAGE */}

                    <p className="text-gray-300 leading-relaxed">

                      {message}

                    </p>


                    {/* ACTION */}

                    {action && (

                      <div className="mt-5 pt-4 border-t border-zinc-800">

                        <p className="text-sm text-gray-500 mb-1">

                          Recommended Action

                        </p>

                        <p className="text-green-400 font-semibold">

                          {action}

                        </p>

                      </div>

                    )}


                    {/* SCORE */}

                    {Number.isFinite(score) &&
                      score > 0 && (

                        <div className="mt-5">

                          <div className="flex justify-between mb-2">

                            <span className="text-xs text-gray-500">

                              Priority Score

                            </span>

                            <span className="text-green-400 text-sm font-bold">

                              {Math.round(
                                score
                              )}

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
                                      score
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


export default AICoach