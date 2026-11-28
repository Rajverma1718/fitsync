import { useEffect, useState } from "react"

import Navbar from "../components/Navbar"

import {
  FileBarChart,
  Flame,
  Droplets,
  Moon,
  Dumbbell,
  Trophy,
  Brain,
  CalendarDays,
  Activity,
  Apple,
  Download,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Footprints
} from "lucide-react"

import {
  getDailyData,
  getFitnessScore,
  getWorkoutStreak,
  getFitnessLevel,
  getReportSummary,
  getWeeklyData,
  getMonthlyData
} from "../utils/dailyStorage"

import { getSteps } from "../api/stepsApi"
import { getProfile } from "../api/authApi"
import { getWorkouts } from "../api/workoutApi"
import { getNutrition } from "../api/nutritionApi"
import { getSleep } from "../api/sleepApi"
import { getWater } from "../api/waterApi"
import { getBMI } from "../api/bmiApi"

import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"


function Reports() {

  // ============================================================
  // BASIC REPORT DATA
  // ============================================================

  const dailyData =
    getDailyData()

  const weeklyData =
    getWeeklyData()

  const monthlyData =
    getMonthlyData()

  const report =
    getReportSummary()


  // ============================================================
  // STEPS STATE
  // ============================================================

  const [stepsData, setStepsData] =
    useState([])

  const [stepsLoading, setStepsLoading] =
    useState(true)


  // ============================================================
  // FETCH STEPS
  // ============================================================

  useEffect(() => {

    const loadSteps = async () => {

      try {

        const response =
          await getSteps()

        let records = []

        if (Array.isArray(response)) {

          records = response

        }

        else if (
          response &&
          Array.isArray(response.steps)
        ) {

          records = response.steps

        }

        else if (
          response &&
          Array.isArray(response.data)
        ) {

          records = response.data

        }

        setStepsData(records)

      }

      catch (error) {

        console.error(
          "Failed to load steps for reports:",
          error
        )

        setStepsData([])

      }

      finally {

        setStepsLoading(false)

      }

    }


    loadSteps()

  }, [])


  // ============================================================
  // TOTALS
  // ============================================================

  const totalWorkouts =
    dailyData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.workouts || 0
        ),
      0
    )


  const totalCalories =
    dailyData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.calories || 0
        ),
      0
    )


  const totalWater =
    dailyData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.water || 0
        ),
      0
    )


  const totalSleep =
    dailyData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.sleep || 0
        ),
      0
    )


  const totalMeals =
    dailyData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.meals || 0
        ),
      0
    )


  const totalDays =
    dailyData.length


  // ============================================================
  // STEP CALCULATIONS
  // ============================================================

  const totalSteps =
    stepsData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.steps || 0
        ),
      0
    )


  const averageSteps =
    stepsData.length > 0
      ? Math.round(
          totalSteps /
          stepsData.length
        )
      : 0


  const totalStepGoals =
    stepsData.reduce(
      (acc, item) =>
        acc +
        Number(
          item.goal || 8000
        ),
      0
    )


  const stepGoalAchievement =
    totalStepGoals > 0
      ? Math.min(
          100,
          Math.round(
            (
              totalSteps /
              totalStepGoals
            ) *
            100
          )
        )
      : 0


  const completedStepDays =
    stepsData.filter(
      item =>
        Number(item.steps || 0) >=
        Number(item.goal || 8000)
    ).length


  // ============================================================
  // AVERAGES
  // ============================================================

  const avgWater =
    totalDays > 0
      ? (
          totalWater /
          totalDays
        ).toFixed(1)
      : 0


  const avgSleep =
    totalDays > 0
      ? (
          totalSleep /
          totalDays
        ).toFixed(1)
      : 0


  // ============================================================
  // SCORE
  // ============================================================

  const fitnessScore =
    getFitnessScore()


  const streak =
    getWorkoutStreak()


  const fitnessLevel =
    getFitnessLevel()


  // ============================================================
  // AI SUMMARY
  // ============================================================

  let aiSummary =
    "Your fitness consistency is improving steadily."


  if (
    fitnessScore >= 80
  ) {

    aiSummary =
      "Excellent performance detected. Your workouts, hydration, recovery and activity levels are highly balanced with strong consistency."

  }

  else if (
    fitnessScore >= 60
  ) {

    aiSummary =
      "Good consistency. Improving hydration, recovery and daily activity slightly can significantly improve your overall performance."

  }

  else if (
    fitnessScore >= 40
  ) {

    aiSummary =
      "Moderate activity detected. Increase workout consistency, daily steps and maintain better sleep recovery."

  }

  else {

    aiSummary =
      "Low activity detected. Focus on building consistent habits in workouts, daily steps, hydration and nutrition."

  }


  // ============================================================
  // EXPORT 30-DAY PDF REPORT
  // ============================================================

  const exportReport = async () => {

    try {

      // ========================================================
      // FETCH ALL DATA FOR CURRENT AUTHENTICATED USER
      // ========================================================

      const [
        profileResponse,
        workoutResponse,
        nutritionResponse,
        sleepResponse,
        waterResponse,
        bmiResponse,
        stepsResponse
      ] = await Promise.all([
        getProfile(),
        getWorkouts(),
        getNutrition(),
        getSleep(),
        getWater(),
        getBMI(),
        getSteps()
      ])


      // ========================================================
      // RESPONSE ARRAY HELPER
      // ========================================================

      const extractArray = (
        response,
        keys = []
      ) => {

        if (
          Array.isArray(response)
        ) {

          return response

        }


        for (
          const key of keys
        ) {

          if (
            Array.isArray(
              response?.[key]
            )
          ) {

            return response[key]

          }

        }


        return []

      }


      // ========================================================
      // CURRENT USER
      // ========================================================

      const user =
        profileResponse?.user ||
        profileResponse?.data?.user ||
        profileResponse?.data ||
        {}


      // ========================================================
      // RECORD ARRAYS
      // ========================================================

      const workouts =
        extractArray(
          workoutResponse,
          [
            "workouts",
            "data"
          ]
        )


      const nutrition =
        extractArray(
          nutritionResponse,
          [
            "nutrition",
            "meals",
            "data"
          ]
        )


      const sleepRecords =
        extractArray(
          sleepResponse,
          [
            "sleep",
            "sleepRecords",
            "data"
          ]
        )


      const waterRecords =
        extractArray(
          waterResponse,
          [
            "water",
            "waterRecords",
            "data"
          ]
        )


      const bmiRecords =
        extractArray(
          bmiResponse,
          [
            "bmi",
            "bmiRecords",
            "data"
          ]
        )


      const stepRecords =
        extractArray(
          stepsResponse,
          [
            "steps",
            "data"
          ]
        )


      // ========================================================
      // SAFE NUMBER
      // ========================================================

      const toNumber = (
        value,
        fallback = 0
      ) => {

        const result =
          Number(value)

        return Number.isFinite(
          result
        )
          ? result
          : fallback

      }


      // ========================================================
      // DATE KEY
      // ========================================================

      const getDateKey = (
        date = new Date()
      ) => {

        const year =
          date.getFullYear()

        const month =
          String(
            date.getMonth() + 1
          ).padStart(
            2,
            "0"
          )

        const day =
          String(
            date.getDate()
          ).padStart(
            2,
            "0"
          )

        return `${year}-${month}-${day}`

      }


      // ========================================================
      // RECORD DATE KEY
      // ========================================================

      const getRecordDateKey = (
        record
      ) => {

        const rawDate =
          record?.date ||
          record?.createdAt


        if (!rawDate) {

          return null

        }


        // Keep YYYY-MM-DD records exactly as stored.

        if (
          typeof rawDate === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(
            rawDate
          )
        ) {

          return rawDate

        }


        const date =
          new Date(rawDate)


        if (
          Number.isNaN(
            date.getTime()
          )
        ) {

          return null

        }


        return getDateKey(
          date
        )

      }


      // ========================================================
      // LAST 30 CALENDAR DAYS
      // ========================================================

      const today =
        new Date()


      const todayKey =
        getDateKey(
          today
        )


      const startDate =
        new Date(
          today
        )


      startDate.setDate(
        startDate.getDate() - 29
      )


      const startKey =
        getDateKey(
          startDate
        )


      // ========================================================
      // FILTER LAST 30 DAYS
      // ========================================================

      const filterLast30Days = (
        records
      ) => {

        return records
          .filter(
            record => {

              const dateKey =
                getRecordDateKey(
                  record
                )


              if (!dateKey) {

                return false

              }


              return (
                dateKey >= startKey &&
                dateKey <= todayKey
              )

            }
          )
          .sort(
            (a, b) => {

              const dateA =
                getRecordDateKey(a) ||
                ""

              const dateB =
                getRecordDateKey(b) ||
                ""

              return dateB.localeCompare(
                dateA
              )

            }
          )

      }


      const last30Workouts =
        filterLast30Days(
          workouts
        )


      const last30Nutrition =
        filterLast30Days(
          nutrition
        )


      const last30Sleep =
        filterLast30Days(
          sleepRecords
        )


      const last30Water =
        filterLast30Days(
          waterRecords
        )


      const last30BMI =
        filterLast30Days(
          bmiRecords
        )


      const last30Steps =
        filterLast30Days(
          stepRecords
        )


      // ========================================================
      // 30-DAY WORKOUT TOTALS
      // ========================================================

      const total30Workouts =
        last30Workouts.length


      const total30WorkoutMinutes =
        last30Workouts.reduce(
          (
            total,
            item
          ) =>
            total +
            toNumber(
              item.duration
            ),
          0
        )


      const total30CaloriesBurned =
        last30Workouts.reduce(
          (
            total,
            item
          ) =>
            total +
            toNumber(
              item.caloriesBurned
            ),
          0
        )


      // ========================================================
      // 30-DAY NUTRITION TOTALS
      // ========================================================

      const total30Meals =
        last30Nutrition.length


      const total30CaloriesConsumed =
        last30Nutrition.reduce(
          (
            total,
            item
          ) =>
            total +
            toNumber(
              item.calories
            ),
          0
        )


      const total30Protein =
        last30Nutrition.reduce(
          (
            total,
            item
          ) =>
            total +
            toNumber(
              item.protein
            ),
          0
        )


      const total30Carbs =
        last30Nutrition.reduce(
          (
            total,
            item
          ) =>
            total +
            toNumber(
              item.carbs
            ),
          0
        )


      const total30Fats =
        last30Nutrition.reduce(
          (
            total,
            item
          ) =>
            total +
            toNumber(
              item.fats
            ),
          0
        )


      // ========================================================
      // 30-DAY WATER TOTAL
      // ========================================================

      const total30Water =
        last30Water.reduce(
          (
            total,
            item
          ) =>
            total +
            toNumber(
              item.amount
            ),
          0
        )


      // ========================================================
      // 30-DAY STEPS TOTAL
      // ========================================================

      const total30Steps =
        last30Steps.reduce(
          (
            total,
            item
          ) =>
            total +
            toNumber(
              item.steps
            ),
          0
        )


      // ========================================================
      // 30-DAY SLEEP TOTAL
      // ========================================================

      const total30Sleep =
        last30Sleep.reduce(
          (
            total,
            item
          ) =>
            total +
            toNumber(
              item.hours
            ),
          0
        )


      // ========================================================
      // 30-DAY AVERAGES
      // ========================================================

      const average30Steps =
        last30Steps.length > 0
          ? Math.round(
              total30Steps /
              last30Steps.length
            )
          : 0


      const average30Water =
        last30Water.length > 0
          ? (
              total30Water /
              last30Water.length
            ).toFixed(1)
          : "0.0"


      const average30Sleep =
        last30Sleep.length > 0
          ? (
              total30Sleep /
              last30Sleep.length
            ).toFixed(1)
          : "0.0"


      // ========================================================
      // CREATE PDF
      // ========================================================

      const doc =
        new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4"
        })


      const pageWidth =
        doc.internal.pageSize.getWidth()


      const pageHeight =
        doc.internal.pageSize.getHeight()


      // ========================================================
      // PDF TITLE HELPER
      // ========================================================

      const addTitle = (
        title
      ) => {

        doc.setFontSize(
          16
        )

        doc.setFont(
          "helvetica",
          "bold"
        )

        doc.text(
          title,
          14,
          18
        )

      }


      // ========================================================
      // PDF TABLE HELPER
      // ========================================================

      const addTable = (
        head,
        body,
        startY = 24
      ) => {

        autoTable(
          doc,
          {
            startY,

            head: [
              head
            ],

            body,

            theme: "grid",

            styles: {
              fontSize: 8,
              cellPadding: 2
            },

            headStyles: {
              fontStyle: "bold"
            },

            margin: {
              left: 14,
              right: 14
            }
          }
        )

      }


      // ========================================================
      // PAGE 1 - REPORT + USER INFORMATION
      // ========================================================

      doc.setFontSize(
        22
      )

      doc.setFont(
        "helvetica",
        "bold"
      )

      doc.text(
        "FitSync",
        14,
        18
      )


      doc.setFontSize(
        16
      )

      doc.text(
        "30-Day Fitness Report",
        14,
        28
      )


      doc.setFontSize(
        10
      )

      doc.setFont(
        "helvetica",
        "normal"
      )

      doc.text(
        `Report Period: ${startKey} to ${todayKey}`,
        14,
        36
      )


      doc.text(
        `Generated: ${todayKey}`,
        14,
        42
      )


      doc.setFontSize(
        14
      )

      doc.setFont(
        "helvetica",
        "bold"
      )

      doc.text(
        "User Information",
        14,
        54
      )


      addTable(
        [
          "Profile",
          "Value"
        ],
        [
          [
            "Name",
            user.name || "N/A"
          ],
          [
            "Email",
            user.email || "N/A"
          ],
          [
            "Age",
            user.age || "N/A"
          ],
          [
            "Gender",
            user.gender || "N/A"
          ],
          [
            "Height",
            user.height
              ? `${user.height} cm`
              : "N/A"
          ],
          [
            "Weight",
            user.weight
              ? `${user.weight} kg`
              : "N/A"
          ],
          [
            "Fitness Goal",
            user.goal || "N/A"
          ],
          [
            "Target Calories",
            user.targetCalories
              ? `${user.targetCalories} kcal`
              : "N/A"
          ],
          [
            "Target Water",
            user.targetWater
              ? `${user.targetWater} L`
              : "N/A"
          ],
          [
            "Target Sleep",
            user.targetSleep
              ? `${user.targetSleep} h`
              : "N/A"
          ]
        ],
        58
      )


      // ========================================================
      // PAGE 2 - 30-DAY SUMMARY
      // ========================================================

      doc.addPage()

      addTitle(
        "30-Day Summary"
      )


      addTable(
        [
          "Metric",
          "Value"
        ],
        [
          [
            "Total Workouts",
            total30Workouts
          ],
          [
            "Workout Duration",
            `${total30WorkoutMinutes} min`
          ],
          [
            "Calories Burned",
            `${total30CaloriesBurned} kcal`
          ],
          [
            "Meals Logged",
            total30Meals
          ],
          [
            "Calories Consumed",
            `${total30CaloriesConsumed} kcal`
          ],
          [
            "Protein",
            `${total30Protein.toFixed(1)} g`
          ],
          [
            "Carbohydrates",
            `${total30Carbs.toFixed(1)} g`
          ],
          [
            "Fats",
            `${total30Fats.toFixed(1)} g`
          ],
          [
            "Total Steps",
            total30Steps.toLocaleString()
          ],
          [
            "Average Daily Steps",
            average30Steps.toLocaleString()
          ],
          [
            "Total Water",
            `${total30Water.toFixed(1)} L`
          ],
          [
            "Average Daily Water",
            `${average30Water} L`
          ],
          [
            "Total Sleep",
            `${total30Sleep.toFixed(1)} h`
          ],
          [
            "Average Sleep",
            `${average30Sleep} h`
          ]
        ]
      )


      // ========================================================
      // PAGE 3 - WORKOUT RECORDS
      // ========================================================

      doc.addPage()

      addTitle(
        "Workout Records - Last 30 Days"
      )


      const workoutRows =
        last30Workouts.length > 0
          ? last30Workouts.map(
              item => [

                getRecordDateKey(
                  item
                ) || "N/A",

                item.workoutName ||
                  "Workout",

                `${toNumber(
                  item.duration
                )} min`,

                `${toNumber(
                  item.caloriesBurned
                )} kcal`,

                item.category ||
                  "N/A",

                item.intensity ||
                  "N/A"

              ]
            )
          : [
              [
                "No records",
                "-",
                "-",
                "-",
                "-",
                "-"
              ]
            ]


      addTable(
        [
          "Date",
          "Workout",
          "Duration",
          "Calories",
          "Category",
          "Intensity"
        ],
        workoutRows
      )


      // ========================================================
      // PAGE 4 - NUTRITION RECORDS
      // ========================================================

      doc.addPage()

      addTitle(
        "Nutrition Records - Last 30 Days"
      )


      const nutritionRows =
        last30Nutrition.length > 0
          ? last30Nutrition.map(
              item => [

                getRecordDateKey(
                  item
                ) || "N/A",

                item.mealName ||
                  "Meal",

                `${toNumber(
                  item.calories
                )} kcal`,

                `${toNumber(
                  item.protein
                )} g`,

                `${toNumber(
                  item.carbs
                )} g`,

                `${toNumber(
                  item.fats
                )} g`

              ]
            )
          : [
              [
                "No records",
                "-",
                "-",
                "-",
                "-",
                "-"
              ]
            ]


      addTable(
        [
          "Date",
          "Meal",
          "Calories",
          "Protein",
          "Carbs",
          "Fats"
        ],
        nutritionRows
      )


      // ========================================================
      // PAGE 5 - SLEEP RECORDS
      // ========================================================

      doc.addPage()

      addTitle(
        "Sleep Records - Last 30 Days"
      )


      const sleepRows =
        last30Sleep.length > 0
          ? last30Sleep.map(
              item => [

                getRecordDateKey(
                  item
                ) || "N/A",

                `${toNumber(
                  item.hours
                )} h`,

                item.quality ??
                  "N/A"

              ]
            )
          : [
              [
                "No records",
                "-",
                "-"
              ]
            ]


      addTable(
        [
          "Date",
          "Sleep Hours",
          "Quality"
        ],
        sleepRows
      )


      // ========================================================
      // PAGE 6 - STEPS RECORDS
      // ========================================================

      doc.addPage()

      addTitle(
        "Steps Records - Last 30 Days"
      )


      const stepRows =
        last30Steps.length > 0
          ? last30Steps.map(
              item => {

                const steps =
                  toNumber(
                    item.steps
                  )


                const goal =
                  toNumber(
                    item.goal ||
                    item.stepGoal ||
                    user.stepGoal ||
                    8000
                  )


                const completion =
                  goal > 0
                    ? Math.round(
                        (
                          steps /
                          goal
                        ) *
                        100
                      )
                    : 0


                return [

                  getRecordDateKey(
                    item
                  ) || "N/A",

                  steps.toLocaleString(),

                  goal.toLocaleString(),

                  `${completion}%`

                ]

              }
            )
          : [
              [
                "No records",
                "-",
                "-",
                "-"
              ]
            ]


      addTable(
        [
          "Date",
          "Steps",
          "Goal",
          "Completion"
        ],
        stepRows
      )


      // ========================================================
      // PAGE 7 - WATER RECORDS
      // ========================================================

      doc.addPage()

      addTitle(
        "Water Intake Records - Last 30 Days"
      )


      const waterRows =
        last30Water.length > 0
          ? last30Water.map(
              item => {

                const amount =
                  toNumber(
                    item.amount
                  )


                const target =
                  toNumber(
                    item.target ||
                    item.goal ||
                    user.targetWater ||
                    4
                  )


                const completion =
                  target > 0
                    ? Math.round(
                        (
                          amount /
                          target
                        ) *
                        100
                      )
                    : 0


                return [

                  getRecordDateKey(
                    item
                  ) || "N/A",

                  `${amount.toFixed(
                    2
                  )} L`,

                  `${target.toFixed(
                    2
                  )} L`,

                  `${completion}%`

                ]

              }
            )
          : [
              [
                "No records",
                "-",
                "-",
                "-"
              ]
            ]


      addTable(
        [
          "Date",
          "Water Intake",
          "Target",
          "Completion"
        ],
        waterRows
      )


      // ========================================================
      // PAGE 8 - BMI RECORDS
      // ========================================================

      doc.addPage()

      addTitle(
        "BMI Records - Last 30 Days"
      )


      const bmiRows =
        last30BMI.length > 0
          ? last30BMI.map(
              item => [

                getRecordDateKey(
                  item
                ) || "N/A",

                toNumber(
                  item.height
                )
                  ? `${toNumber(
                      item.height
                    )} cm`
                  : "-",

                toNumber(
                  item.weight
                )
                  ? `${toNumber(
                      item.weight
                    )} kg`
                  : "-",

                toNumber(
                  item.bmi
                ).toFixed(1),

                item.category ||
                  item.bmiCategory ||
                  "N/A"

              ]
            )
          : [
              [
                "No records",
                "-",
                "-",
                "-",
                "-"
              ]
            ]


      addTable(
        [
          "Date",
          "Height",
          "Weight",
          "BMI",
          "Category"
        ],
        bmiRows
      )


      // ========================================================
      // FINAL PERFORMANCE PAGE
      // ========================================================

      doc.addPage()

      addTitle(
        "Performance Overview"
      )


      doc.setFontSize(
        11
      )

      doc.setFont(
        "helvetica",
        "normal"
      )


      const performanceLines = [

        `Fitness Level: ${fitnessLevel}`,

        `Fitness Score: ${fitnessScore}%`,

        `Workout Streak: ${streak} days`,

        `Total Workouts: ${total30Workouts}`,

        `Total Workout Duration: ${total30WorkoutMinutes} min`,

        `Total Calories Burned: ${total30CaloriesBurned} kcal`,

        `Meals Logged: ${total30Meals}`,

        `Calories Consumed: ${total30CaloriesConsumed} kcal`,

        `Total Steps: ${total30Steps.toLocaleString()}`,

        `Average Daily Steps: ${average30Steps.toLocaleString()}`,

        `Total Water Intake: ${total30Water.toFixed(1)} L`,

        `Average Daily Water: ${average30Water} L`,

        `Total Sleep: ${total30Sleep.toFixed(1)} h`,

        `Average Sleep: ${average30Sleep} h`

      ]


      let performanceY =
        32


      performanceLines.forEach(
        line => {

          doc.text(
            line,
            18,
            performanceY
          )

          performanceY += 8

        }
      )


      performanceY += 6


      doc.setFontSize(
        14
      )

      doc.setFont(
        "helvetica",
        "bold"
      )

      doc.text(
        "AI Performance Summary",
        14,
        performanceY
      )


      performanceY += 9


      doc.setFontSize(
        10
      )

      doc.setFont(
        "helvetica",
        "normal"
      )


      const summaryLines =
        doc.splitTextToSize(
          aiSummary,
          pageWidth - 28
        )


      doc.text(
        summaryLines,
        14,
        performanceY
      )


      // ========================================================
      // FOOTER ON EVERY PAGE
      // ========================================================

      const totalPages =
        doc.getNumberOfPages()


      for (
        let page = 1;
        page <= totalPages;
        page++
      ) {

        doc.setPage(
          page
        )


        doc.setFontSize(
          8
        )

        doc.setFont(
          "helvetica",
          "normal"
        )


        doc.text(
          `FitSync - 30-Day Fitness Report | Page ${page} of ${totalPages}`,
          14,
          pageHeight - 8
        )

      }


      // ========================================================
      // DOWNLOAD PDF
      // ========================================================

      doc.save(
        `FitSync-30-Day-Report-${todayKey}.pdf`
      )

    }

    catch (error) {

      console.error(
        "PDF Report Export Error:",
        error
      )


      alert(
        "Unable to generate the PDF report. Please make sure you are logged in and try again."
      )

    }

  }


  // ============================================================
  // REPORT CARD
  // ============================================================

  const ReportCard = ({
    icon,
    title,
    value,
    subtitle
  }) => (

    <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-8 text-center shadow-2xl hover:scale-[1.02] transition duration-300">

      <div className="flex justify-center mb-5">

        {icon}

      </div>


      <h2 className="text-5xl font-black text-green-400 mb-3">

        {value}

      </h2>


      <p className="text-2xl font-bold text-white mb-2">

        {title}

      </p>


      <p className="text-zinc-400">

        {subtitle}

      </p>

    </div>

  )


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden">


      {/* ========================================================
          BACKGROUND
      ======================================================== */}

      <div className="fixed inset-0 -z-10">

        <div className="absolute top-10 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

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

            <FileBarChart
              size={60}
              className="text-green-400"
            />

          </div>

        </div>


        <h1 className="text-6xl font-extrabold text-green-400 mb-6">

          Advanced Fitness Reports

        </h1>


        <p className="text-zinc-400 text-2xl max-w-4xl mx-auto leading-relaxed">

          AI-powered weekly and monthly
          performance analytics with recovery,
          hydration, activity and consistency
          tracking.

        </p>

      </div>


      {/* ========================================================
          TOP ACTIONS
      ======================================================== */}

      <section className="px-6 mb-12">

        <div className="flex flex-col lg:flex-row gap-6">


          <button
            onClick={exportReport}
            className="flex-1 bg-green-500 hover:bg-green-600 py-5 rounded-3xl text-2xl font-bold flex items-center justify-center gap-4 transition hover:scale-[1.01]"
          >

            <Download
              size={30}
            />

            Export Report

          </button>


          <div className="flex-1 bg-zinc-900 border border-green-500/20 rounded-3xl p-5 flex items-center justify-center gap-4">

            <ShieldCheck
              size={36}
              className="text-green-400"
            />


            <div>

              <h2 className="text-2xl font-bold text-green-400">

                Fitness Level

              </h2>


              <p className="text-zinc-300 text-lg">

                {fitnessLevel}

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          MAIN REPORT CARDS
      ======================================================== */}

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 px-6 mb-16">


        {/* WORKOUTS */}

        <ReportCard
          icon={
            <Dumbbell
              size={42}
              className="text-green-400"
            />
          }
          title="Total Workouts"
          value={totalWorkouts}
          subtitle="Workout sessions completed"
        />


        {/* CALORIES */}

        <ReportCard
          icon={
            <Flame
              size={42}
              className="text-orange-400"
            />
          }
          title="Calories Burned"
          value={totalCalories}
          subtitle="Estimated calories burned"
        />


        {/* WATER */}

        <ReportCard
          icon={
            <Droplets
              size={42}
              className="text-cyan-400"
            />
          }
          title="Average Water"
          value={`${avgWater}L`}
          subtitle="Daily hydration average"
        />


        {/* SLEEP */}

        <ReportCard
          icon={
            <Moon
              size={42}
              className="text-purple-400"
            />
          }
          title="Average Sleep"
          value={`${avgSleep}h`}
          subtitle="Daily recovery average"
        />


        {/* MEALS */}

        <ReportCard
          icon={
            <Apple
              size={42}
              className="text-red-400"
            />
          }
          title="Meals Logged"
          value={totalMeals}
          subtitle="Nutrition tracking entries"
        />


        {/* STREAK */}

        <ReportCard
          icon={
            <Trophy
              size={42}
              className="text-yellow-400"
            />
          }
          title="Workout Streak"
          value={streak}
          subtitle="Current active streak"
        />


        {/* STEPS */}

        <ReportCard
          icon={
            <Footprints
              size={42}
              className="text-green-400"
            />
          }
          title="Total Steps"
          value={
            stepsLoading
              ? "..."
              : totalSteps.toLocaleString()
          }
          subtitle="Total steps tracked"
        />


        {/* AVERAGE STEPS */}

        <ReportCard
          icon={
            <Activity
              size={42}
              className="text-cyan-400"
            />
          }
          title="Average Steps"
          value={
            stepsLoading
              ? "..."
              : averageSteps.toLocaleString()
          }
          subtitle="Average daily steps"
        />


        {/* STEP GOAL */}

        <ReportCard
          icon={
            <TrendingUp
              size={42}
              className="text-yellow-400"
            />
          }
          title="Step Goal"
          value={
            stepsLoading
              ? "..."
              : `${stepGoalAchievement}%`
          }
          subtitle={`${completedStepDays} goal days completed`}
        />

      </section>


      {/* ========================================================
          AI REPORT
      ======================================================== */}

      <section className="px-6 mb-16">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex items-center gap-5 mb-8">

            <Brain
              size={50}
              className="text-green-400"
            />

            <div>

              <h2 className="text-5xl font-bold text-green-400">

                AI Summary Report

              </h2>

              <p className="text-zinc-400 mt-2 text-lg">

                Smart performance analysis generated by AI

              </p>

            </div>

          </div>


          <div className="bg-black border border-zinc-800 rounded-3xl p-8">

            <p className="text-2xl text-zinc-300 leading-relaxed">

              {aiSummary}

            </p>

          </div>

        </div>

      </section>


      {/* ========================================================
          STEPS PERFORMANCE
      ======================================================== */}

      <section className="px-6 mb-16">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex items-center gap-5 mb-8">

            <Footprints
              size={48}
              className="text-green-400"
            />

            <div>

              <h2 className="text-4xl font-bold text-green-400">

                Daily Steps Performance

              </h2>

              <p className="text-zinc-400 mt-2">

                Activity and step-goal achievement overview

              </p>

            </div>

          </div>


          <div className="grid md:grid-cols-3 gap-6">


            {/* TOTAL */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-500 mb-2">

                Total Steps

              </p>

              <p className="text-4xl font-bold text-green-400">

                {
                  stepsLoading
                    ? "..."
                    : totalSteps.toLocaleString()
                }

              </p>

            </div>


            {/* AVERAGE */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-500 mb-2">

                Average Per Day

              </p>

              <p className="text-4xl font-bold text-cyan-400">

                {
                  stepsLoading
                    ? "..."
                    : averageSteps.toLocaleString()
                }

              </p>

            </div>


            {/* GOAL */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <p className="text-zinc-500 mb-2">

                Goal Achievement

              </p>

              <p className="text-4xl font-bold text-yellow-400">

                {
                  stepsLoading
                    ? "..."
                    : `${stepGoalAchievement}%`
                }

              </p>

            </div>

          </div>


          {/* PROGRESS */}

          <div className="mt-8">

            <div className="flex justify-between mb-3">

              <span className="text-zinc-400">

                Overall Step Goal Progress

              </span>

              <span className="text-green-400 font-bold">

                {
                  stepsLoading
                    ? "..."
                    : `${stepGoalAchievement}%`
                }

              </span>

            </div>


            <div className="w-full h-5 bg-black rounded-full overflow-hidden">

              <div
                className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500 rounded-full transition-all duration-700"
                style={{
                  width:
                    `${stepGoalAchievement}%`
                }}
              ></div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          FITNESS SCORE
      ======================================================== */}

      <section className="px-6 mb-16">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex justify-between items-center mb-6">

            <div className="flex items-center gap-4">

              <Activity
                size={42}
                className="text-cyan-400"
              />

              <h2 className="text-4xl font-bold text-green-400">

                Overall Fitness Score

              </h2>

            </div>


            <span className="text-5xl font-black text-white">

              {fitnessScore}%

            </span>

          </div>


          <div className="w-full h-8 bg-black rounded-full overflow-hidden">

            <div
              className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500 rounded-full transition-all duration-700"
              style={{
                width:
                  `${fitnessScore}%`
              }}
            ></div>

          </div>

        </div>

      </section>


      {/* ========================================================
          WEEKLY ANALYTICS
      ======================================================== */}

      <section className="px-6 mb-16">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">

            <CalendarDays
              size={42}
              className="text-yellow-400"
            />

            <h2 className="text-4xl font-bold text-green-400">

              Weekly Analytics

            </h2>

          </div>


          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

            {weeklyData.map(
              (
                item,
                index
              ) => (

                <div
                  key={index}
                  className="bg-black border border-zinc-800 rounded-2xl p-6"
                >

                  <h3 className="text-xl font-bold text-green-400 mb-3">

                    Day {index + 1}

                  </h3>


                  <p className="text-zinc-300">

                    Workouts:
                    {" "}
                    {item.workouts}

                  </p>


                  <p className="text-zinc-300">

                    Water:
                    {" "}
                    {item.water}L

                  </p>


                  <p className="text-zinc-300">

                    Sleep:
                    {" "}
                    {item.sleep}h

                  </p>

                </div>

              )
            )}

          </div>

        </div>

      </section>


      {/* ========================================================
          MONTHLY SUMMARY
      ======================================================== */}

      <section className="px-6 mb-16">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">

            <TrendingUp
              size={42}
              className="text-cyan-400"
            />

            <h2 className="text-4xl font-bold text-green-400">

              Monthly Performance

            </h2>

          </div>


          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">


            {/* CALORIES */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <h3 className="text-2xl font-bold text-orange-400 mb-4">

                Calories

              </h3>

              <p className="text-zinc-300 text-lg">

                {report.totalCalories}
                {" "}
                total calories burned this month.

              </p>

            </div>


            {/* HYDRATION */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <h3 className="text-2xl font-bold text-cyan-400 mb-4">

                Hydration

              </h3>

              <p className="text-zinc-300 text-lg">

                {report.totalWater}
                L total hydration tracked.

              </p>

            </div>


            {/* RECOVERY */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <h3 className="text-2xl font-bold text-purple-400 mb-4">

                Recovery

              </h3>

              <p className="text-zinc-300 text-lg">

                Average recovery:
                {" "}
                {report.averageSleep}
                h sleep.

              </p>

            </div>


            {/* STEPS */}

            <div className="bg-black border border-zinc-800 rounded-2xl p-6">

              <h3 className="text-2xl font-bold text-green-400 mb-4 flex items-center gap-3">

                <Footprints
                  size={28}
                />

                Steps

              </h3>

              <p className="text-zinc-300 text-lg">

                {
                  stepsLoading
                    ? "Loading..."
                    : `${totalSteps.toLocaleString()} total steps tracked.`
                }

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          FINAL PERFORMANCE
      ======================================================== */}

      <section className="px-6 pb-20">

        <div className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">

            <Sparkles
              size={45}
              className="text-yellow-400"
            />

            <h2 className="text-5xl font-bold text-green-400">

              Final Performance Overview

            </h2>

          </div>


          <div className="bg-black border border-zinc-800 rounded-3xl p-8">

            <p className="text-2xl text-zinc-300 leading-relaxed">

              You have completed
              {" "}

              <span className="text-green-400 font-bold">

                {totalWorkouts}

              </span>

              {" "}

              workouts and burned
              {" "}

              <span className="text-orange-400 font-bold">

                {totalCalories}

              </span>

              {" "}

              calories across
              {" "}

              <span className="text-cyan-400 font-bold">

                {totalDays}

              </span>

              {" "}

              active fitness tracking days.

              {" "}

              You have also tracked
              {" "}

              <span className="text-green-400 font-bold">

                {
                  stepsLoading
                    ? "..."
                    : totalSteps.toLocaleString()
                }

              </span>

              {" "}

              total steps with an average of
              {" "}

              <span className="text-cyan-400 font-bold">

                {
                  stepsLoading
                    ? "..."
                    : averageSteps.toLocaleString()
                }

              </span>

              {" "}

              steps per tracked day.

              {" "}

              Your current fitness level is
              {" "}

              <span className="text-yellow-400 font-bold">

                {fitnessLevel}

              </span>

              {" "}

              with an overall score of
              {" "}

              <span className="text-purple-400 font-bold">

                {fitnessScore}%

              </span>

              {" "}

              and a streak of
              {" "}

              <span className="text-green-400 font-bold">

                {streak}

              </span>

              {" "}

              days.

            </p>

          </div>

        </div>

      </section>


    </div>

  )

}


export default Reports
