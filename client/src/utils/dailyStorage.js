// ============================================================
// FITSYNC - DAILY STORAGE
// ============================================================
// Stores daily fitness data separately for each logged-in user.
//
// IMPORTANT:
// 1. Every user gets a unique LocalStorage key.
// 2. Workout calories and nutrition calories are stored
//    separately for clean personalization/ML features.
// 3. The old "calories" field is preserved for compatibility.
// ============================================================


// ============================================================
// SAFE JSON PARSE
// ============================================================

const safeParse = (data) => {

  try {

    return JSON.parse(data)

  } catch {

    return null

  }

}


// ============================================================
// GET CURRENT USER
// ============================================================

export const getCurrentUser = () => {

  const user = safeParse(
    localStorage.getItem("user")
  )


  // INVALID USER

  if (!user || !user.email) {

    return null

  }


  return user

}


// ============================================================
// GET USER STORAGE KEY
// ============================================================

export const getUserStorageKey = () => {

  const user =
    getCurrentUser()


  // GUEST USER

  if (!user) {

    return "dailyFitnessData_guest"

  }


  // UNIQUE USER STORAGE

  return `dailyFitnessData_${user.email}`

}


// ============================================================
// TODAY DATE
// ============================================================

export const getTodayDate = () => {

  return new Date().toLocaleDateString()

}


// ============================================================
// GET ALL USER DATA
// ============================================================

export const getDailyData = () => {

  const storageKey =
    getUserStorageKey()


  const data =
    safeParse(
      localStorage.getItem(
        storageKey
      )
    )


  return Array.isArray(data)
    ? data
    : []

}


// ============================================================
// SAVE USER DATA
// ============================================================

export const saveDailyData = (
  data
) => {

  const storageKey =
    getUserStorageKey()


  localStorage.setItem(

    storageKey,

    JSON.stringify(data)

  )


  // LIVE UPDATE

  window.dispatchEvent(
    new Event("storage")
  )

}


// ============================================================
// CLEAR CURRENT USER DATA
// ============================================================

export const clearCurrentUserData =
  () => {

    const storageKey =
      getUserStorageKey()


    localStorage.removeItem(
      storageKey
    )

  }


// ============================================================
// CREATE DEFAULT DAILY OBJECT
// ============================================================

const createDefaultDay = () => {

  return {

    date:
      getTodayDate(),

    workouts:
      0,

    // BACKWARD COMPATIBILITY
    calories:
      0,

    // NEW SEPARATE FEATURES
    caloriesBurned:
      0,

    caloriesConsumed:
      0,

    water:
      0,

    sleep:
      0,

    meals:
      0,

    protein:
      0,

    carbs:
      0,

    fats:
      0

  }

}


// ============================================================
// GET TODAY DATA
// ============================================================

export const getTodayData = () => {

  const today =
    getTodayDate()


  const allData =
    getDailyData()


  let todayData =
    allData.find(
      (item) =>
        item.date === today
    )


  // CREATE NEW DAY

  if (!todayData) {

    todayData =
      createDefaultDay()


    allData.push(
      todayData
    )


    saveDailyData(
      allData
    )

  }


  // ==========================================================
  // BACKWARD COMPATIBILITY
  // ==========================================================
  // Older records may not contain the new fields.
  // Add them without deleting existing data.

  if (
    todayData.caloriesBurned === undefined
  ) {

    todayData.caloriesBurned = 0

  }


  if (
    todayData.caloriesConsumed === undefined
  ) {

    todayData.caloriesConsumed = 0

  }


  return todayData

}


// ============================================================
// UPDATE TODAY DATA
// ============================================================

export const updateTodayData = (
  updates
) => {

  const today =
    getTodayDate()


  const allData =
    getDailyData()


  const index =
    allData.findIndex(
      (item) =>
        item.date === today
    )


  // CREATE NEW ENTRY

  if (index === -1) {

    const newData = {

      ...createDefaultDay(),

      ...updates

    }


    allData.push(
      newData
    )

  }


  // UPDATE EXISTING ENTRY

  else {

    allData[index] = {

      ...allData[index],

      ...updates

    }

  }


  saveDailyData(
    allData
  )

}


// ============================================================
// ADD WATER
// ============================================================

export const addWater = (
  amount
) => {

  const today =
    getTodayData()


  updateTodayData({

    water:

      Number(
        today.water || 0
      ) +

      Number(amount || 0)

  })

}


// ============================================================
// ADD WORKOUT
// ============================================================

export const addWorkoutStats = (
  calories
) => {

  const today =
    getTodayData()


  const workoutCalories =
    Number(calories || 0)


  updateTodayData({

    workouts:

      Number(
        today.workouts || 0
      ) + 1,


    // KEEP OLD FIELD FOR
    // EXISTING APP COMPATIBILITY

    calories:

      Number(
        today.calories || 0
      ) +

      workoutCalories,


    // NEW CLEAN FEATURE

    caloriesBurned:

      Number(
        today.caloriesBurned || 0
      ) +

      workoutCalories

  })

}


// ============================================================
// ADD SLEEP
// ============================================================

export const addSleepStats = (
  hours
) => {

  updateTodayData({

    sleep:
      Number(hours || 0)

  })

}


// ============================================================
// ADD MEAL
// ============================================================

export const addMealStats = (
  mealData
) => {

  const today =
    getTodayData()


  const mealCalories =
    Number(
      mealData?.calories || 0
    )


  const mealProtein =
    Number(
      mealData?.protein || 0
    )


  const mealCarbs =
    Number(
      mealData?.carbs || 0
    )


  const mealFats =
    Number(
      mealData?.fats || 0
    )


  updateTodayData({

    meals:

      Number(
        today.meals || 0
      ) + 1,


    // KEEP OLD FIELD FOR
    // EXISTING APP COMPATIBILITY

    calories:

      Number(
        today.calories || 0
      ) +

      mealCalories,


    // NEW CLEAN FEATURE

    caloriesConsumed:

      Number(
        today.caloriesConsumed || 0
      ) +

      mealCalories,


    protein:

      Number(
        today.protein || 0
      ) +

      mealProtein,


    carbs:

      Number(
        today.carbs || 0
      ) +

      mealCarbs,


    fats:

      Number(
        today.fats || 0
      ) +

      mealFats

  })

}


// ============================================================
// WEEKLY DATA
// ============================================================

export const getWeeklyData =
  () => {

    return getDailyData().slice(
      -7
    )

  }


// ============================================================
// MONTHLY DATA
// ============================================================

export const getMonthlyData =
  () => {

    return getDailyData().slice(
      -30
    )

  }


// ============================================================
// TOTAL CALORIES
// ============================================================
// Keeps the original behaviour for existing dashboard/
// achievement components.

export const getTotalCalories =
  () => {

    return getDailyData().reduce(

      (acc, item) =>

        acc +

        Number(
          item.calories || 0
        ),

      0

    )

  }


// ============================================================
// TOTAL CALORIES BURNED
// ============================================================

export const getTotalCaloriesBurned =
  () => {

    return getDailyData().reduce(

      (acc, item) =>

        acc +

        Number(
          item.caloriesBurned || 0
        ),

      0

    )

  }


// ============================================================
// TOTAL CALORIES CONSUMED
// ============================================================

export const getTotalCaloriesConsumed =
  () => {

    return getDailyData().reduce(

      (acc, item) =>

        acc +

        Number(
          item.caloriesConsumed || 0
        ),

      0

    )

  }


// ============================================================
// TOTAL WATER
// ============================================================

export const getTotalWater =
  () => {

    return getDailyData().reduce(

      (acc, item) =>

        acc +

        Number(
          item.water || 0
        ),

      0

    )

  }


// ============================================================
// AVG SLEEP
// ============================================================

export const getAverageSleep =
  () => {

    const allData =
      getDailyData()


    if (
      allData.length === 0
    ) {

      return 0

    }


    const totalSleep =
      allData.reduce(

        (acc, item) =>

          acc +

          Number(
            item.sleep || 0
          ),

        0

      )


    return (

      totalSleep /
      allData.length

    ).toFixed(1)

  }


// ============================================================
// TOTAL WORKOUTS
// ============================================================

export const getTotalWorkouts =
  () => {

    return getDailyData().reduce(

      (acc, item) =>

        acc +

        Number(
          item.workouts || 0
        ),

      0

    )

  }


// ============================================================
// WORKOUT STREAK
// ============================================================

export const getWorkoutStreak =
  () => {

    return getTotalWorkouts()

  }


// ============================================================
// BEST STREAK
// ============================================================

export const getBestStreak =
  () => {

    return getWorkoutStreak()

  }


// ============================================================
// FITNESS SCORE
// ============================================================

export const getFitnessScore =
  () => {

    const today =
      getTodayData()


    let score = 0


    if (
      today.workouts >= 1
    ) {

      score += 25

    }


    if (
      today.water >= 3
    ) {

      score += 25

    }


    if (
      today.sleep >= 7
    ) {

      score += 25

    }


    if (
      today.meals >= 2
    ) {

      score += 25

    }


    return score

  }


// ============================================================
// FITNESS LEVEL
// ============================================================

export const getFitnessLevel =
  () => {

    const score =
      getFitnessScore()


    if (
      score >= 90
    ) {

      return "Elite"

    }


    if (
      score >= 75
    ) {

      return "Advanced"

    }


    if (
      score >= 50
    ) {

      return "Intermediate"

    }


    if (
      score >= 25
    ) {

      return "Beginner"

    }


    return "Starter"

  }


// ============================================================
// ACHIEVEMENTS
// ============================================================

export const getAchievements =
  () => {

    const totalCalories =
      getTotalCalories()


    const totalWater =
      getTotalWater()


    const totalWorkouts =
      getTotalWorkouts()


    const streak =
      getWorkoutStreak()


    return {

      beginner:
        totalWorkouts >= 1,


      consistencyKing:
        streak >= 7,


      calorieCrusher:
        totalCalories >= 10000,


      hydrationMaster:
        totalWater >= 50,


      eliteWarrior:
        streak >= 30,


      sleepMaster:
        getAverageSleep() >= 7

    }

  }


// ============================================================
// AI RECOMMENDATIONS
// ============================================================
// Kept unchanged intentionally.
// Phase 2/3 will replace this static/rule-based system
// with the personalized recommendation engine.

export const getAIRecommendations =
  () => {

    const today =
      getTodayData()


    const recommendations =
      []


    if (
      today.water < 3
    ) {

      recommendations.push(

        "Increase water intake to improve hydration and recovery."

      )

    }


    if (
      today.sleep < 7
    ) {

      recommendations.push(

        "Sleep recovery is low. Aim for 7-9 hours sleep."

      )

    }


    if (
      today.workouts < 1
    ) {

      recommendations.push(

        "Complete at least one workout session today."

      )

    }


    if (
      today.meals < 2
    ) {

      recommendations.push(

        "Track balanced meals with proper protein intake."

      )

    }


    if (
      recommendations.length === 0
    ) {

      recommendations.push(

        "Excellent progress today. Keep maintaining consistency."

      )

    }


    return recommendations

  }


// ============================================================
// REPORT SUMMARY
// ============================================================

export const getReportSummary =
  () => {

    return {

      score:
        getFitnessScore(),


      level:
        getFitnessLevel(),


      streak:
        getWorkoutStreak(),


      bestStreak:
        getBestStreak(),


      totalCalories:
        getTotalCalories(),


      totalCaloriesBurned:
        getTotalCaloriesBurned(),


      totalCaloriesConsumed:
        getTotalCaloriesConsumed(),


      totalWater:
        getTotalWater(),


      averageSleep:
        getAverageSleep(),


      totalWorkouts:
        getTotalWorkouts()

    }

  }