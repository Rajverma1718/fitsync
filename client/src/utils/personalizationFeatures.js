// ============================================================
// FitSync - Personalized Feature Builder
// ============================================================
// Purpose:
// Combine user profile + workout + nutrition + sleep + BMI +
// water + steps + historical daily data into one unified
// personalization feature set.
//
// IMPORTANT:
// Every API request uses the currently authenticated user's
// token. Therefore, features are generated only from the
// currently authenticated user's data.
// ============================================================


import { getProfile } from "../api/authApi"
import { getWorkouts } from "../api/workoutApi"
import { getNutrition } from "../api/nutritionApi"
import { getSleep } from "../api/sleepApi"
import { getBMI } from "../api/bmiApi"
import { getWater } from "../api/waterApi"
import { getSteps } from "../api/stepsApi"


// ============================================================
// SAFE NUMBER
// ============================================================

const toNumber = (
  value,
  fallback = 0
) => {

  const number =
    Number(value)

  return Number.isFinite(number)
    ? number
    : fallback
}


// ============================================================
// ROUND NUMBER
// ============================================================

const round = (
  value,
  decimals = 2
) => {

  const number =
    toNumber(value)

  const multiplier =
    10 ** decimals

  return (
    Math.round(
      number * multiplier
    ) / multiplier
  )
}


// ============================================================
// DATE HELPERS
// ============================================================

const getLocalDateKey = (
  date = new Date()
) => {

  const year =
    date.getFullYear()

  const month =
    String(
      date.getMonth() + 1
    ).padStart(2, "0")

  const day =
    String(
      date.getDate()
    ).padStart(2, "0")

  return `${year}-${month}-${day}`
}


// ============================================================
// RECORD DATE KEY
// ============================================================

const getRecordDateKey = (
  record
) => {

  const rawDate =
    record?.date ||
    record?.createdAt

  if (!rawDate) {
    return null
  }


  let date =
    new Date(rawDate)


  if (
    Number.isNaN(
      date.getTime()
    )
  ) {

    const parsedDate =
      Date.parse(
        String(rawDate)
      )

    if (
      !Number.isNaN(
        parsedDate
      )
    ) {

      date =
        new Date(
          parsedDate
        )
    }
  }


  if (
    Number.isNaN(
      date.getTime()
    )
  ) {

    return null
  }


  return getLocalDateKey(
    date
  )
}


// ============================================================
// RESPONSE ARRAY HELPER
// ============================================================

const extractArray = (
  response,
  possibleKeys = []
) => {

  if (
    Array.isArray(response)
  ) {

    return response
  }


  for (
    const key of possibleKeys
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


// ============================================================
// SLEEP QUALITY SCORE
// ============================================================
// Excellent = 5
// Good      = 4
// Fair      = 3
// Poor      = 2
// Very Poor = 1
// ============================================================

const getSleepQualityScore = (
  quality
) => {

  if (
    quality === undefined ||
    quality === null
  ) {

    return 0
  }


  const normalized =
    String(quality)
      .trim()
      .toLowerCase()


  const qualityMap = {

    excellent: 5,

    good: 4,

    fair: 3,

    poor: 2,

    "very poor": 1

  }


  if (
    qualityMap[
      normalized
    ]
  ) {

    return qualityMap[
      normalized
    ]
  }


  return toNumber(
    quality
  )
}


// ============================================================
// DAILY TOTAL BUILDER
// ============================================================
// Groups multiple records from the same day.
// Useful for nutrition, water and steps.
// ============================================================

const buildDailyTotals = (
  records,
  valueKeys = []
) => {

  const dailyTotals = {}


  records.forEach(
    (record) => {

      const date =
        getRecordDateKey(
          record
        )

      if (!date) {
        return
      }


      if (
        !dailyTotals[date]
      ) {

        dailyTotals[date] = 0
      }


      let value = 0


      for (
        const key of valueKeys
      ) {

        if (
          record?.[key] !==
          undefined &&
          record?.[key] !==
          null
        ) {

          value =
            toNumber(
              record[key]
            )

          break
        }
      }


      dailyTotals[date] +=
        value
    }
  )


  return dailyTotals
}


// ============================================================
// DAILY RECORD VALUE BUILDER
// ============================================================
// Keeps one latest value per day.
// Useful for sleep.
// ============================================================

const buildLatestDailyValues = (
  records,
  valueGetter
) => {

  const dailyValues = {}


  records.forEach(
    (record) => {

      const date =
        getRecordDateKey(
          record
        )

      if (!date) {
        return
      }


      dailyValues[date] =
        valueGetter(
          record
        )
    }
  )


  return dailyValues
}


// ============================================================
// FETCH USER DATA
// ============================================================

export const buildPersonalizationFeatures =
  async () => {

    try {

      // ======================================================
      // FETCH ALL DATA FOR CURRENT AUTHENTICATED USER
      // ======================================================

      const [
        profileResponse,
        workoutResponse,
        nutritionResponse,
        sleepResponse,
        bmiResponse,
        waterResponse,
        stepsResponse
      ] = await Promise.all([

        getProfile(),

        getWorkouts(),

        getNutrition(),

        getSleep(),

        getBMI(),

        getWater(),

        getSteps()

      ])


      // ======================================================
      // PROFILE
      // ======================================================

      const user =
        profileResponse?.user ||
        profileResponse?.data?.user ||
        profileResponse?.data ||
        {}


      const profile = {

        name:
          user.name || "",

        age:
          toNumber(
            user.age
          ),

        gender:
          user.gender ||
          "Male",

        height:
          toNumber(
            user.height
          ),

        weight:
          toNumber(
            user.weight
          ),

        goal:
          user.goal ||
          "Maintenance",

        targetCalories:
          toNumber(
            user.targetCalories,
            2500
          ),

        targetWater:
          toNumber(
            user.targetWater,
            4
          ),

        targetSleep:
          toNumber(
            user.targetSleep,
            8
          )

      }


      // ======================================================
      // EXTRACT ARRAYS
      // ======================================================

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


      const bmiRecords =
        extractArray(
          bmiResponse,
          [
            "bmi",
            "bmiRecords",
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


      const stepRecords =
        extractArray(
          stepsResponse,
          [
            "steps",
            "data"
          ]
        )


      // ======================================================
      // TODAY
      // ======================================================

      const todayKey =
        getLocalDateKey()


      const todayWorkouts =
        workouts.filter(
          (item) =>
            getRecordDateKey(
              item
            ) === todayKey
        )


      const todayNutrition =
        nutrition.filter(
          (item) =>
            getRecordDateKey(
              item
            ) === todayKey
        )


      const todaySleep =
        sleepRecords.filter(
          (item) =>
            getRecordDateKey(
              item
            ) === todayKey
        )


      const todayWater =
        waterRecords.filter(
          (item) =>
            getRecordDateKey(
              item
            ) === todayKey
        )


      const todaySteps =
        stepRecords.filter(
          (item) =>
            getRecordDateKey(
              item
            ) === todayKey
        )


      // ======================================================
      // TODAY WORKOUT FEATURES
      // ======================================================

      const workoutsToday =
        todayWorkouts.length


      const workoutMinutesToday =
        todayWorkouts.reduce(
          (
            total,
            workout
          ) => {

            return (
              total +
              toNumber(
                workout.duration
              )
            )

          },
          0
        )


      const caloriesBurnedToday =
        todayWorkouts.reduce(
          (
            total,
            workout
          ) => {

            return (
              total +
              toNumber(
                workout.caloriesBurned
              )
            )

          },
          0
        )


      // ======================================================
      // TODAY NUTRITION FEATURES
      // ======================================================

      const mealsToday =
        todayNutrition.length


      const caloriesConsumedToday =
        todayNutrition.reduce(
          (
            total,
            meal
          ) => {

            return (
              total +
              toNumber(
                meal.calories
              )
            )

          },
          0
        )


      const proteinToday =
        todayNutrition.reduce(
          (
            total,
            meal
          ) => {

            return (
              total +
              toNumber(
                meal.protein
              )
            )

          },
          0
        )


      const carbsToday =
        todayNutrition.reduce(
          (
            total,
            meal
          ) => {

            return (
              total +
              toNumber(
                meal.carbs
              )
            )

          },
          0
        )


      const fatsToday =
        todayNutrition.reduce(
          (
            total,
            meal
          ) => {

            return (
              total +
              toNumber(
                meal.fats
              )
            )

          },
          0
        )


      // ======================================================
      // TODAY SLEEP FEATURES
      // ======================================================

      const latestSleepToday =
        todaySleep.length > 0
          ? todaySleep[
              todaySleep.length - 1
            ]
          : null


      const sleepHoursToday =
        toNumber(
          latestSleepToday?.hours
        )


      const sleepQualityToday =
        getSleepQualityScore(
          latestSleepToday?.quality
        )


      // ======================================================
      // TODAY WATER
      // ======================================================

      const waterToday =
        todayWater.reduce(
          (
            total,
            item
          ) => {

            return (
              total +
              toNumber(
                item.amount
              )
            )

          },
          0
        )


      // ======================================================
      // TODAY STEPS
      // ======================================================

      const latestStepsToday =
        todaySteps.length > 0
          ? todaySteps[
              todaySteps.length - 1
            ]
          : null


      const stepsToday =
        toNumber(
          latestStepsToday?.steps
        )


      const stepGoalToday =
        toNumber(
          latestStepsToday?.goal,
          8000
        )


      const stepProgressToday =
        stepGoalToday > 0
          ? stepsToday /
            stepGoalToday
          : 0


      const stepsRemainingToday =
        Math.max(
          stepGoalToday -
            stepsToday,
          0
        )


      // ======================================================
      // LATEST BMI
      // ======================================================

      const sortedBMIRecords =
        [...bmiRecords].sort(
          (a, b) => {

            const dateA =
              new Date(
                a?.date ||
                a?.createdAt ||
                0
              )

            const dateB =
              new Date(
                b?.date ||
                b?.createdAt ||
                0
              )

            return dateB - dateA
          }
        )


      const latestBMI =
        sortedBMIRecords.length > 0
          ? sortedBMIRecords[0]
          : null


      const currentBMI =
        toNumber(
          latestBMI?.bmi
        )


      const latestWeight =
        toNumber(
          latestBMI?.weight,
          profile.weight
        )


      const latestHeight =
        toNumber(
          latestBMI?.height,
          profile.height
        )


      // ======================================================
      // BMI CATEGORY
      // ======================================================

      let bmiCategory =
        "Unknown"


      if (
        currentBMI > 0
      ) {

        if (
          currentBMI < 18.5
        ) {

          bmiCategory =
            "Underweight"

        }
        else if (
          currentBMI < 25
        ) {

          bmiCategory =
            "Normal"

        }
        else if (
          currentBMI < 30
        ) {

          bmiCategory =
            "Overweight"

        }
        else {

          bmiCategory =
            "Obese"
        }
      }


      // ======================================================
      // CURRENT PERFORMANCE
      // ======================================================

      const calorieBalance =
        caloriesConsumedToday -
        caloriesBurnedToday


      const hydrationRate =
        profile.targetWater > 0
          ? waterToday /
            profile.targetWater
          : 0


      const sleepRate =
        profile.targetSleep > 0
          ? sleepHoursToday /
            profile.targetSleep
          : 0


      const calorieTargetRate =
        profile.targetCalories > 0
          ? caloriesConsumedToday /
            profile.targetCalories
          : 0


      // ======================================================
      // HISTORICAL DATE SET
      // ======================================================

      const allDates =
        new Set()


      workouts.forEach(
        (item) => {

          const date =
            getRecordDateKey(
              item
            )

          if (date) {
            allDates.add(date)
          }
        }
      )


      nutrition.forEach(
        (item) => {

          const date =
            getRecordDateKey(
              item
            )

          if (date) {
            allDates.add(date)
          }
        }
      )


      sleepRecords.forEach(
        (item) => {

          const date =
            getRecordDateKey(
              item
            )

          if (date) {
            allDates.add(date)
          }
        }
      )


      waterRecords.forEach(
        (item) => {

          const date =
            getRecordDateKey(
              item
            )

          if (date) {
            allDates.add(date)
          }
        }
      )


      bmiRecords.forEach(
        (item) => {

          const date =
            getRecordDateKey(
              item
            )

          if (date) {
            allDates.add(date)
          }
        }
      )


      stepRecords.forEach(
        (item) => {

          const date =
            getRecordDateKey(
              item
            )

          if (date) {
            allDates.add(date)
          }
        }
      )


      const trackedDays =
        allDates.size


      // ======================================================
      // LAST 30 DAYS
      // ======================================================

      const thirtyDaysAgo =
        new Date()


      thirtyDaysAgo.setDate(
        thirtyDaysAgo.getDate() -
        30
      )


      const recentWorkouts =
        workouts.filter(
          (item) => {

            const date =
              new Date(
                item?.date ||
                item?.createdAt
              )

            return (
              !Number.isNaN(
                date.getTime()
              ) &&
              date >=
                thirtyDaysAgo
            )
          }
        )


      const recentNutrition =
        nutrition.filter(
          (item) => {

            const date =
              new Date(
                item?.date ||
                item?.createdAt
              )

            return (
              !Number.isNaN(
                date.getTime()
              ) &&
              date >=
                thirtyDaysAgo
            )
          }
        )


      const recentSleep =
        sleepRecords.filter(
          (item) => {

            const date =
              new Date(
                item?.date ||
                item?.createdAt
              )

            return (
              !Number.isNaN(
                date.getTime()
              ) &&
              date >=
                thirtyDaysAgo
            )
          }
        )


      const recentWater =
        waterRecords.filter(
          (item) => {

            const date =
              new Date(
                item?.date ||
                item?.createdAt
              )

            return (
              !Number.isNaN(
                date.getTime()
              ) &&
              date >=
                thirtyDaysAgo
            )
          }
        )


      const recentSteps =
        stepRecords.filter(
          (item) => {

            const date =
              new Date(
                item?.date ||
                item?.createdAt
              )

            return (
              !Number.isNaN(
                date.getTime()
              ) &&
              date >=
                thirtyDaysAgo
            )
          }
        )


      // ======================================================
      // HISTORICAL WORKOUT FEATURES
      // ======================================================

      const historicalWorkoutDays =
        new Set(
          recentWorkouts
            .map(
              (item) =>
                getRecordDateKey(
                  item
                )
            )
            .filter(Boolean)
        ).size


      const totalWorkoutMinutes30Days =
        recentWorkouts.reduce(
          (
            total,
            workout
          ) => {

            return (
              total +
              toNumber(
                workout.duration
              )
            )

          },
          0
        )


      const totalCaloriesBurned30Days =
        recentWorkouts.reduce(
          (
            total,
            workout
          ) => {

            return (
              total +
              toNumber(
                workout.caloriesBurned
              )
            )

          },
          0
        )


      // ======================================================
      // HISTORICAL NUTRITION
      // ======================================================

      const totalCaloriesConsumed30Days =
        recentNutrition.reduce(
          (
            total,
            meal
          ) => {

            return (
              total +
              toNumber(
                meal.calories
              )
            )

          },
          0
        )


      const totalProtein30Days =
        recentNutrition.reduce(
          (
            total,
            meal
          ) => {

            return (
              total +
              toNumber(
                meal.protein
              )
            )

          },
          0
        )


      const totalCarbs30Days =
        recentNutrition.reduce(
          (
            total,
            meal
          ) => {

            return (
              total +
              toNumber(
                meal.carbs
              )
            )

          },
          0
        )


      const totalFats30Days =
        recentNutrition.reduce(
          (
            total,
            meal
          ) => {

            return (
              total +
              toNumber(
                meal.fats
              )
            )

          },
          0
        )


      // ======================================================
      // DAILY NUTRITION TOTALS
      // ======================================================

      const dailyCalories =
        buildDailyTotals(
          recentNutrition,
          [
            "calories"
          ]
        )


      const dailyProtein =
        buildDailyTotals(
          recentNutrition,
          [
            "protein"
          ]
        )


      const dailyCarbs =
        buildDailyTotals(
          recentNutrition,
          [
            "carbs"
          ]
        )


      const dailyFats =
        buildDailyTotals(
          recentNutrition,
          [
            "fats"
          ]
        )


      const nutritionTrackedDays =
        Object.keys(
          dailyCalories
        ).length


      const averageCaloriesConsumed30Days =
        nutritionTrackedDays > 0
          ? Object.values(
              dailyCalories
            ).reduce(
              (
                total,
                value
              ) =>
                total +
                value,
              0
            ) /
            nutritionTrackedDays
          : 0


      const averageProtein30Days =
        nutritionTrackedDays > 0
          ? Object.values(
              dailyProtein
            ).reduce(
              (
                total,
                value
              ) =>
                total +
                value,
              0
            ) /
            nutritionTrackedDays
          : 0


      const averageCarbs30Days =
        nutritionTrackedDays > 0
          ? Object.values(
              dailyCarbs
            ).reduce(
              (
                total,
                value
              ) =>
                total +
                value,
              0
            ) /
            nutritionTrackedDays
          : 0


      const averageFats30Days =
        nutritionTrackedDays > 0
          ? Object.values(
              dailyFats
            ).reduce(
              (
                total,
                value
              ) =>
                total +
                value,
              0
            ) /
            nutritionTrackedDays
          : 0


      // ======================================================
      // HISTORICAL SLEEP
      // ======================================================

      const dailySleepHours =
        buildLatestDailyValues(
          recentSleep,
          (item) =>
            toNumber(
              item.hours
            )
        )


      const sleepTrackedDays =
        Object.keys(
          dailySleepHours
        ).length


      const averageSleep30Days =
        sleepTrackedDays > 0
          ? Object.values(
              dailySleepHours
            ).reduce(
              (
                total,
                value
              ) =>
                total +
                value,
              0
            ) /
            sleepTrackedDays
          : 0


      // ======================================================
      // HISTORICAL WATER
      // ======================================================

      const dailyWater =
        buildDailyTotals(
          recentWater,
          [
            "amount"
          ]
        )


      const waterTrackedDays =
        Object.keys(
          dailyWater
        ).length


      const averageWater30Days =
        waterTrackedDays > 0
          ? Object.values(
              dailyWater
            ).reduce(
              (
                total,
                value
              ) =>
                total +
                value,
              0
            ) /
            waterTrackedDays
          : 0


      // ======================================================
      // HISTORICAL STEPS
      // ======================================================

      const dailySteps =
        buildDailyTotals(
          recentSteps,
          [
            "steps"
          ]
        )


      const stepsTrackedDays =
        Object.keys(
          dailySteps
        ).length


      const totalSteps30Days =
        Object.values(
          dailySteps
        ).reduce(
          (
            total,
            value
          ) =>
            total +
            value,
          0
        )


      const averageSteps30Days =
        stepsTrackedDays > 0
          ? totalSteps30Days /
            stepsTrackedDays
          : 0


      const stepGoalRecords =
        recentSteps.filter(
          (item) =>
            toNumber(
              item?.goal
            ) > 0
        )


      const averageStepGoal30Days =
        stepGoalRecords.length > 0
          ? stepGoalRecords.reduce(
              (
                total,
                item
              ) =>
                total +
                toNumber(
                  item.goal
                ),
              0
            ) /
            stepGoalRecords.length
          : 8000


      const stepGoalAchievementRate30Days =
        stepsTrackedDays > 0 &&
        averageStepGoal30Days > 0
          ? averageSteps30Days /
            averageStepGoal30Days
          : 0


      // ======================================================
      // WORKOUT CONSISTENCY
      // ======================================================

      const workoutConsistency =
        trackedDays > 0
          ? historicalWorkoutDays /
            Math.min(
              trackedDays,
              30
            )
          : 0


      // ======================================================
      // WEIGHT CHANGE
      // ======================================================

      const bmiWeights =
        bmiRecords
          .map(
            (item) => ({

              date:
                getRecordDateKey(
                  item
                ),

              weight:
                toNumber(
                  item.weight
                )

            })
          )
          .filter(
            (item) =>
              item.date &&
              item.weight > 0
          )
          .sort(
            (a, b) =>
              new Date(
                a.date
              ) -
              new Date(
                b.date
              )
          )


      let startingWeight =
        latestWeight


      if (
        bmiWeights.length > 0
      ) {

        startingWeight =
          bmiWeights[0].weight
      }


      const weightChange =
        latestWeight -
        startingWeight


      // ======================================================
      // FINAL UNIFIED FEATURE SET
      // ======================================================

      const features = {

        // ----------------------------------------------------
        // USER PROFILE
        // ----------------------------------------------------

        profile: {

          name:
            profile.name,

          age:
            profile.age,

          gender:
            profile.gender,

          height:
            profile.height,

          weight:
            profile.weight,

          goal:
            profile.goal,

          targetCalories:
            profile.targetCalories,

          targetWater:
            profile.targetWater,

          targetSleep:
            profile.targetSleep

        },


        // ----------------------------------------------------
        // TODAY
        // ----------------------------------------------------

        current: {

          workouts:
            workoutsToday,

          workoutMinutes:
            workoutMinutesToday,

          caloriesBurned:
            round(
              caloriesBurnedToday
            ),

          meals:
            mealsToday,

          caloriesConsumed:
            round(
              caloriesConsumedToday
            ),

          protein:
            round(
              proteinToday
            ),

          carbs:
            round(
              carbsToday
            ),

          fats:
            round(
              fatsToday
            ),

          water:
            round(
              waterToday
            ),

          sleep:
            round(
              sleepHoursToday
            ),

          sleepQuality:
            sleepQualityToday,

          bmi:
            round(
              currentBMI
            ),

          steps:
            stepsToday,

          stepGoal:
            stepGoalToday,

          stepProgress:
            round(
              stepProgressToday
            ),

          stepsRemaining:
            stepsRemainingToday,

          calorieBalance:
            round(
              calorieBalance
            ),

          hydrationRate:
            round(
              hydrationRate
            ),

          sleepRate:
            round(
              sleepRate
            ),

          calorieTargetRate:
            round(
              calorieTargetRate
            )

        },


        // ----------------------------------------------------
        // HISTORICAL
        // ----------------------------------------------------

        historical: {

          trackedDays:
            trackedDays,

          workoutDays30:
            historicalWorkoutDays,

          workoutMinutes30:
            round(
              totalWorkoutMinutes30Days
            ),

          caloriesBurned30:
            round(
              totalCaloriesBurned30Days
            ),

          caloriesConsumed30:
            round(
              totalCaloriesConsumed30Days
            ),

          protein30:
            round(
              totalProtein30Days
            ),

          carbs30:
            round(
              totalCarbs30Days
            ),

          fats30:
            round(
              totalFats30Days
            ),

          averageCaloriesConsumed30:
            round(
              averageCaloriesConsumed30Days
            ),

          averageProtein30:
            round(
              averageProtein30Days
            ),

          averageCarbs30:
            round(
              averageCarbs30Days
            ),

          averageFats30:
            round(
              averageFats30Days
            ),

          averageWater30:
            round(
              averageWater30Days
            ),

          averageSleep30:
            round(
              averageSleep30Days
            ),

          workoutConsistency:
            round(
              workoutConsistency
            ),

          // --------------------------------------------------
          // STEPS
          // --------------------------------------------------

          totalSteps30:
            round(
              totalSteps30Days
            ),

          averageSteps30:
            round(
              averageSteps30Days
            ),

          averageStepGoal30:
            round(
              averageStepGoal30Days
            ),

          stepGoalAchievementRate30:
            round(
              stepGoalAchievementRate30Days
            ),

          stepsTrackedDays:
            stepsTrackedDays,

          nutritionTrackedDays:
            nutritionTrackedDays,

          sleepTrackedDays:
            sleepTrackedDays,

          waterTrackedDays:
            waterTrackedDays

        },


        // ----------------------------------------------------
        // BODY / PROGRESS
        // ----------------------------------------------------

        progress: {

          latestWeight:
            latestWeight,

          latestHeight:
            latestHeight,

          latestBMI:
            currentBMI,

          bmiCategory:
            bmiCategory,

          startingWeight:
            startingWeight,

          weightChange:
            weightChange

        },


        // ----------------------------------------------------
        // DATA AVAILABILITY
        // ----------------------------------------------------

        dataAvailability: {

          hasProfile:
            Boolean(
              user &&
              (
                user.email ||
                user._id ||
                user.id
              )
            ),

          hasWorkoutData:
            workouts.length > 0,

          hasNutritionData:
            nutrition.length > 0,

          hasSleepData:
            sleepRecords.length > 0,

          hasWaterData:
            waterRecords.length > 0,

          hasBMIData:
            bmiRecords.length > 0,

          hasStepsData:
            stepRecords.length > 0

        }

      }


      // ======================================================
      // RETURN
      // ======================================================

      return {

        success:
          true,

        features

      }

    }


    // ========================================================
    // ERROR HANDLING
    // ========================================================

    catch (error) {

      console.error(
        "Personalization Feature Builder Error:",
        error
      )


      return {

        success:
          false,

        features:
          null,

        error:
          error?.response?.data?.message ||
          error?.message ||
          "Unable to build personalization features"

      }

    }

  }


// ============================================================
// DEFAULT EXPORT
// ============================================================

export default buildPersonalizationFeatures