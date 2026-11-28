import { useState } from "react"

import {
  getPersonalizedRecommendations
} from "../utils/personalizedRecommendations"

import {
  Sparkles,
  RefreshCw,
  Trophy,
  Dumbbell,
  Apple,
  Droplets,
  Moon,
  Footprints,
  Target,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  TrendingUp,
  Brain,
  Activity
} from "lucide-react"


// ============================================================
// CATEGORY ICON
// ============================================================

const getCategoryIcon = (category) => {

  const value =
    String(category || "").toLowerCase()


  if (value.includes("workout")) {

    return (
      <Dumbbell
        size={24}
        className="text-green-400"
      />
    )

  }


  if (value.includes("nutrition")) {

    return (
      <Apple
        size={24}
        className="text-orange-400"
      />
    )

  }


  if (value.includes("hydration")) {

    return (
      <Droplets
        size={24}
        className="text-cyan-400"
      />
    )

  }


  if (
    value.includes("sleep") ||
    value.includes("recovery")
  ) {

    return (
      <Moon
        size={24}
        className="text-purple-400"
      />
    )

  }


  if (value.includes("step")) {

    return (
      <Footprints
        size={24}
        className="text-blue-400"
      />
    )

  }


  if (value.includes("daily")) {

    return (
      <Target
        size={24}
        className="text-yellow-400"
      />
    )

  }


  return (
    <Activity
      size={24}
      className="text-green-400"
    />
  )

}


// ============================================================
// PRIORITY STYLING
// ============================================================

const getPriorityStyle = (priority) => {

  const value =
    String(priority || "").toLowerCase()


  if (value === "high") {

    return {
      wrapper:
        "bg-red-500/10 border-red-500/20 text-red-400",

      dot:
        "bg-red-400"
    }

  }


  if (value === "medium") {

    return {
      wrapper:
        "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",

      dot:
        "bg-yellow-400"
    }

  }


  return {
    wrapper:
      "bg-green-500/10 border-green-500/20 text-green-400",

    dot:
      "bg-green-400"
  }

}


// ============================================================
// SCORE COLOR
// ============================================================

const getScoreColor = (score) => {

  const numericScore =
    Number(score) || 0


  if (numericScore >= 80) {

    return "text-green-400"

  }


  if (numericScore >= 50) {

    return "text-yellow-400"

  }


  return "text-red-400"

}


// ============================================================
// MAIN COMPONENT
// ============================================================

const Recommendation = () => {

  const [result, setResult] =
    useState(null)

  const [loading, setLoading] =
    useState(false)

  const [expandedId, setExpandedId] =
    useState(null)


  // ==========================================================
  // GENERATE PERSONALIZED RECOMMENDATIONS
  // ==========================================================

  const generateRecommendations = async () => {

    setLoading(true)

    setResult(null)

    setExpandedId(null)


    try {

      const response =
        await getPersonalizedRecommendations()


      setResult(response)

    }

    catch (error) {

      console.error(
        "Personal Recommendation Error:",
        error
      )


      setResult({

        success: false,

        recommendations: [],

        topRecommendation: null,

        summary: null,

        error:
          error?.response?.data?.message ||
          error?.message ||
          "Unable to generate personalized recommendations."

      })

    }

    finally {

      setLoading(false)

    }

  }


  // ==========================================================
  // RECOMMENDATION CARD
  // ==========================================================

  const RecommendationCard = ({
    recommendation,
    index
  }) => {

    const priorityStyle =
      getPriorityStyle(
        recommendation.priority
      )


    const recommendationId =
      recommendation.id ||
      `${recommendation.category}-${index}`


    const isExpanded =
      expandedId === recommendationId


    return (

      <div
        className="
          group
          bg-zinc-900/90
          border
          border-zinc-800
          hover:border-green-500/30
          rounded-3xl
          p-6
          sm:p-7
          transition-all
          duration-300
          hover:shadow-[0_0_35px_rgba(34,197,94,0.08)]
        "
      >

        {/* ==================================================
            CARD HEADER
            ================================================== */}

        <div className="flex items-start justify-between gap-4">

          <div className="flex items-start gap-4">

            <div className="bg-green-500/10 p-3 rounded-2xl shrink-0">

              {getCategoryIcon(
                recommendation.category
              )}

            </div>


            <div>

              <div className="flex items-center gap-3 flex-wrap">

                <span className="text-xs font-bold text-zinc-600">

                  #{index + 1}

                </span>


                <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">

                  {recommendation.category}

                </span>

              </div>


              <h3 className="text-xl sm:text-2xl font-bold text-white mt-2">

                {recommendation.title}

              </h3>

            </div>

          </div>


          {/* SCORE */}

          <div className="text-right shrink-0">

            <p className="text-xs text-zinc-600">

              Score

            </p>

            <p
              className={`text-2xl font-black ${getScoreColor(
                recommendation.score
              )}`}
            >

              {recommendation.score}

            </p>

          </div>

        </div>


        {/* ==================================================
            PRIORITY
            ================================================== */}

        <div className="flex items-center gap-3 mt-5">

          <div
            className={`
              inline-flex
              items-center
              gap-2
              px-3
              py-1.5
              rounded-full
              border
              text-xs
              font-bold
              uppercase
              tracking-wide
              ${priorityStyle.wrapper}
            `}
          >

            <span
              className={`
                w-2
                h-2
                rounded-full
                ${priorityStyle.dot}
              `}
            />

            {recommendation.priority || "Low"}

          </div>


          <div className="text-xs text-zinc-600">

            Personalized for your current data

          </div>

        </div>


        {/* ==================================================
            MESSAGE
            ================================================== */}

        <div className="mt-6 bg-black/60 border border-zinc-800 rounded-2xl p-5">

          <p className="text-zinc-300 leading-7">

            {recommendation.message}

          </p>

        </div>


        {/* ==================================================
            ACTION
            ================================================== */}

        <div className="mt-4 bg-green-500/5 border border-green-500/15 rounded-2xl p-5">

          <div className="flex items-start gap-3">

            <CheckCircle2
              size={22}
              className="text-green-400 mt-1 shrink-0"
            />

            <div>

              <p className="text-xs uppercase tracking-wider text-green-400 font-bold mb-2">

                Recommended Action

              </p>

              <p className="text-zinc-200 leading-7">

                {recommendation.action}

              </p>

            </div>

          </div>

        </div>


        {/* ==================================================
            METRICS TOGGLE
            ================================================== */}

        {recommendation.metrics && (

          <div className="mt-5">

            <button
              onClick={() =>
                setExpandedId(
                  isExpanded
                    ? null
                    : recommendationId
                )
              }
              className="
                w-full
                flex
                items-center
                justify-between
                gap-4
                px-4
                py-3
                rounded-xl
                bg-zinc-800/60
                hover:bg-zinc-800
                text-zinc-300
                hover:text-green-400
                transition
                text-sm
                font-semibold
              "
            >

              <span>

                Why this recommendation?

              </span>


              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  isExpanded
                    ? "rotate-180"
                    : ""
                }`}
              />

            </button>


            {isExpanded && (

              <div className="mt-3 bg-black border border-zinc-800 rounded-2xl p-5">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  {Object.entries(
                    recommendation.metrics
                  ).map(
                    (
                      [key, value]
                    ) => (

                      <div
                        key={key}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl p-4"
                      >

                        <p className="text-xs text-zinc-600 capitalize mb-1">

                          {key
                            .replace(
                              /([A-Z])/g,
                              " $1"
                            )
                            .trim()}

                        </p>

                        <p className="text-zinc-200 font-semibold break-words">

                          {typeof value ===
                          "object"

                            ? JSON.stringify(
                                value
                              )

                            : String(value)}

                        </p>

                      </div>

                    )
                  )}

                </div>

              </div>

            )}

          </div>

        )}

      </div>

    )

  }


  // ==========================================================
  // RETURN
  // ==========================================================

  return (

    <div className="min-h-screen bg-black text-white">

      {/* ======================================================
          BACKGROUND
          ====================================================== */}

      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute top-20 left-10 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl"></div>

      </div>


      {/* ======================================================
          MAIN
          ====================================================== */}

      <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-32 pb-24">


        {/* ==================================================
            HERO HEADER
            ================================================== */}

        <section className="text-center mb-12">

          <div className="flex justify-center mb-6">

            <div className="relative">

              <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full"></div>

              <div className="relative bg-zinc-900 border border-green-500/30 p-5 rounded-3xl">

                <Brain
                  size={50}
                  className="text-green-400"
                />

              </div>

            </div>

          </div>


          <div className="flex justify-center items-center gap-3 mb-4">

            <Sparkles
              size={24}
              className="text-green-400"
            />

            <span className="text-green-400 uppercase tracking-[0.25em] text-sm font-bold">

              AI Personalization

            </span>

            <Sparkles
              size={24}
              className="text-green-400"
            />

          </div>


          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">

            Personal Recommendations

          </h1>


          <p className="text-zinc-400 text-lg sm:text-xl max-w-3xl mx-auto mt-5 leading-relaxed">

            Personalized fitness guidance generated from
            your current health, fitness and activity data.

          </p>


          {/* GENERATE BUTTON */}

          <button
            onClick={generateRecommendations}
            disabled={loading}
            className="
              mt-8
              px-7
              py-4
              rounded-2xl
              bg-green-500
              hover:bg-green-400
              disabled:bg-zinc-700
              disabled:text-zinc-500
              text-black
              font-bold
              text-base
              transition-all
              duration-300
              shadow-[0_0_30px_rgba(34,197,94,0.12)]
              inline-flex
              items-center
              justify-center
              gap-3
            "
          >

            <RefreshCw
              size={20}
              className={
                loading
                  ? "animate-spin"
                  : ""
              }
            />

            {loading
              ? "Analyzing Your Data..."
              : result
                ? "Refresh Recommendations"
                : "Generate Recommendations"
            }

          </button>

        </section>


        {/* ==================================================
            LOADING
            ================================================== */}

        {loading && (

          <section className="bg-zinc-900/80 border border-green-500/20 rounded-3xl p-10 mb-10">

            <div className="flex flex-col items-center text-center">

              <div className="relative mb-6">

                <div className="w-16 h-16 border-4 border-zinc-800 border-t-green-400 rounded-full animate-spin"></div>

                <Brain
                  size={22}
                  className="absolute inset-0 m-auto text-green-400"
                />

              </div>


              <h2 className="text-2xl font-bold text-white">

                Analyzing Your Fitness Data

              </h2>


              <p className="text-zinc-500 mt-3 max-w-xl">

                FitSync is analyzing your profile,
                workouts, nutrition, hydration, sleep,
                BMI and daily steps to generate
                personalized recommendations.

              </p>

            </div>

          </section>

        )}


        {/* ==================================================
            RESULT
            ================================================== */}

        {!loading && result && (

          <>

            {/* =================================================
                ERROR
                ================================================= */}

            {!result.success && (

              <section className="bg-red-500/10 border border-red-500/30 rounded-3xl p-6 mb-10">

                <div className="flex items-start gap-4">

                  <AlertCircle
                    size={28}
                    className="text-red-400 shrink-0"
                  />

                  <div>

                    <h2 className="text-xl font-bold text-red-400">

                      Recommendation Generation Failed

                    </h2>


                    <p className="text-red-300/80 mt-2">

                      {result.error ||
                        "Something went wrong while generating recommendations."}

                    </p>

                  </div>

                </div>

              </section>

            )}


            {/* =================================================
                SUCCESS
                ================================================= */}

            {result.success && (

              <>


                {/* =============================================
                    STATUS
                    ============================================= */}

                <section className="bg-green-500/5 border border-green-500/20 rounded-2xl p-4 mb-8 flex items-center gap-3">

                  <CheckCircle2
                    size={22}
                    className="text-green-400"
                  />

                  <p className="text-green-300">

                    Your personalized recommendations are ready.

                  </p>

                </section>


                {/* =============================================
                    TOP RECOMMENDATION
                    ============================================= */}

                {result.topRecommendation && (

                  <section className="relative overflow-hidden bg-zinc-900 border border-green-500/30 rounded-3xl p-7 sm:p-9 mb-10 shadow-[0_0_50px_rgba(34,197,94,0.08)]">

                    <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>


                    <div className="relative">

                      <div className="flex items-center gap-3 mb-6">

                        <div className="bg-yellow-500/10 p-3 rounded-2xl">

                          <Trophy
                            size={28}
                            className="text-yellow-400"
                          />

                        </div>


                        <div>

                          <p className="text-xs uppercase tracking-widest text-yellow-400 font-bold">

                            Top Priority

                          </p>

                          <h2 className="text-2xl sm:text-3xl font-black text-white">

                            Your #1 Recommendation

                          </h2>

                        </div>

                      </div>


                      <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-center">


                        <div>

                          <div className="flex items-center gap-3 flex-wrap mb-4">

                            {getCategoryIcon(
                              result.topRecommendation.category
                            )}


                            <span className="text-sm text-zinc-500 uppercase tracking-wider font-bold">

                              {result.topRecommendation.category}

                            </span>

                          </div>


                          <h3 className="text-3xl sm:text-4xl font-black text-green-400">

                            {result.topRecommendation.title}

                          </h3>


                          <p className="text-zinc-300 text-lg leading-8 mt-5">

                            {result.topRecommendation.message}

                          </p>


                          <div className="mt-6 bg-black/60 border border-green-500/15 rounded-2xl p-5">

                            <p className="text-xs uppercase tracking-wider text-green-400 font-bold mb-2">

                              Recommended Action

                            </p>


                            <p className="text-zinc-200 leading-7">

                              {result.topRecommendation.action}

                            </p>

                          </div>

                        </div>


                        {/* SCORE */}

                        <div className="flex justify-center">

                          <div className="w-36 h-36 rounded-full border-8 border-green-500/20 flex flex-col items-center justify-center bg-black">

                            <span
                              className={`text-4xl font-black ${getScoreColor(
                                result.topRecommendation.score
                              )}`}
                            >

                              {result.topRecommendation.score}

                            </span>


                            <span className="text-xs text-zinc-600 uppercase tracking-wider">

                              Score

                            </span>

                          </div>

                        </div>

                      </div>

                    </div>

                  </section>

                )}


                {/* =============================================
                    SUMMARY
                    ============================================= */}

                {result.summary && (

                  <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">


                    {/* TOTAL */}

                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

                      <div className="flex items-center gap-3">

                        <div className="bg-green-500/10 p-3 rounded-xl">

                          <Activity
                            size={22}
                            className="text-green-400"
                          />

                        </div>


                        <div>

                          <p className="text-xs text-zinc-600">

                            Total

                          </p>

                          <p className="text-2xl font-black text-white">

                            {result.summary.total}

                          </p>

                        </div>

                      </div>

                    </div>


                    {/* HIGH */}

                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

                      <div className="flex items-center gap-3">

                        <div className="bg-red-500/10 p-3 rounded-xl">

                          <AlertCircle
                            size={22}
                            className="text-red-400"
                          />

                        </div>


                        <div>

                          <p className="text-xs text-zinc-600">

                            High Priority

                          </p>

                          <p className="text-2xl font-black text-red-400">

                            {result.summary.highPriority}

                          </p>

                        </div>

                      </div>

                    </div>


                    {/* MEDIUM */}

                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

                      <div className="flex items-center gap-3">

                        <div className="bg-yellow-500/10 p-3 rounded-xl">

                          <TrendingUp
                            size={22}
                            className="text-yellow-400"
                          />

                        </div>


                        <div>

                          <p className="text-xs text-zinc-600">

                            Medium Priority

                          </p>

                          <p className="text-2xl font-black text-yellow-400">

                            {result.summary.mediumPriority}

                          </p>

                        </div>

                      </div>

                    </div>


                    {/* LOW */}

                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

                      <div className="flex items-center gap-3">

                        <div className="bg-cyan-500/10 p-3 rounded-xl">

                          <CheckCircle2
                            size={22}
                            className="text-cyan-400"
                          />

                        </div>


                        <div>

                          <p className="text-xs text-zinc-600">

                            Low Priority

                          </p>

                          <p className="text-2xl font-black text-cyan-400">

                            {result.summary.lowPriority}

                          </p>

                        </div>

                      </div>

                    </div>

                  </section>

                )}


                {/* =============================================
                    ALL RECOMMENDATIONS
                    ============================================= */}

                {Array.isArray(
                  result.recommendations
                ) &&
                result.recommendations.length > 0 && (

                  <section>

                    <div className="flex items-end justify-between mb-6">

                      <div>

                        <div className="flex items-center gap-3">

                          <Sparkles
                            size={28}
                            className="text-green-400"
                          />

                          <h2 className="text-3xl sm:text-4xl font-black text-white">

                            Your Recommendations

                          </h2>

                        </div>


                        <p className="text-zinc-500 mt-2">

                          Personalized actions based on your current data

                        </p>

                      </div>


                      <div className="hidden sm:block text-sm text-zinc-600">

                        {result.recommendations.length}
                        {" "}
                        recommendations

                      </div>

                    </div>


                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                      {result.recommendations.map(
                        (
                          recommendation,
                          index
                        ) => (

                          <RecommendationCard
                            key={
                              recommendation.id ||
                              index
                            }
                            recommendation={
                              recommendation
                            }
                            index={
                              index
                            }
                          />

                        )
                      )}

                    </div>

                  </section>

                )}


                {/* =============================================
                    EMPTY
                    ============================================= */}

                {(!Array.isArray(
                  result.recommendations
                ) ||
                  result.recommendations.length ===
                    0) && (

                  <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-12 text-center">

                    <div className="bg-green-500/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">

                      <Sparkles
                        size={38}
                        className="text-green-400"
                      />

                    </div>


                    <h2 className="text-2xl font-bold text-white">

                      No Recommendations Available

                    </h2>


                    <p className="text-zinc-500 max-w-xl mx-auto mt-3 leading-7">

                      The personalization engine completed
                      successfully, but there are currently
                      no recommendations to display.

                    </p>

                  </section>

                )}

              </>

            )}

          </>

        )}


        {/* ==================================================
            INITIAL STATE
            ================================================== */}

        {!loading && !result && (

          <section className="bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10 sm:p-16 text-center">

            <div className="bg-green-500/10 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-7">

              <Sparkles
                size={46}
                className="text-green-400"
              />

            </div>


            <h2 className="text-3xl font-black text-white">

              Ready for Your Personal Plan?

            </h2>


            <p className="text-zinc-500 max-w-2xl mx-auto mt-4 leading-7">

              Generate recommendations to see what
              FitSync suggests based on your latest
              fitness and health information.

            </p>

          </section>

        )}

      </main>

    </div>

  )

}


export default Recommendation
