const fs = require("fs")
const path = require("path")


// ============================================================
// FILE PATHS
// ============================================================

const inputFile = path.join(
  __dirname,
  "raw-dataset.json"
)

const outputFile = path.join(
  __dirname,
  "features-dataset.json"
)


// ============================================================
// LOAD RAW DATA
// ============================================================

const loadRawData = () => {

  if (!fs.existsSync(inputFile)) {

    throw new Error(
      "raw-dataset.json was not found. Run exportRawData.js first."
    )

  }

  const fileData = fs.readFileSync(
    inputFile,
    "utf-8"
  )

  return JSON.parse(fileData)
}


// ============================================================
// SAFE NUMBER
// ============================================================

const safeNumber = (value, defaultValue = 0) => {

  const number = Number(value)

  if (Number.isFinite(number)) {
    return number
  }

  return defaultValue
}


// ============================================================
// DATE KEY
// ============================================================

const getDateKey = (date) => {

  if (!date) {
    return null
  }

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return null
  }

  return parsedDate.toISOString().split("T")[0]
}


// ============================================================
// NORMALIZE TEXT
// ============================================================

const normalizeText = (value, defaultValue = "Unknown") => {

  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return defaultValue
  }

  return String(value).trim()
}


// ============================================================
// ENCODE SLEEP QUALITY
// ============================================================

const encodeSleepQuality = (quality) => {

  const value = normalizeText(
    quality,
    "Unknown"
  ).toLowerCase()


  if (
    value === "excellent" ||
    value === "good" ||
    value === "high"
  ) {
    return 3
  }


  if (
    value === "average" ||
    value === "medium" ||
    value === "fair"
  ) {
    return 2
  }


  if (
    value === "poor" ||
    value === "bad" ||
    value === "low"
  ) {
    return 1
  }


  return 0
}


// ============================================================
// CREATE DAILY MAP
// ============================================================

const createDailyMap = (userData) => {

  const dailyMap = new Map()


  // ----------------------------------------------------------
  // CREATE DAY IF IT DOES NOT EXIST
  // ----------------------------------------------------------

  const ensureDay = (dateKey) => {

    if (!dateKey) {
      return null
    }


    if (!dailyMap.has(dateKey)) {

      dailyMap.set(
        dateKey,
        {

          date: dateKey,

          // Activity
          steps: 0,
          stepGoal: 8000,
          stepRecords: 0,

          // Workout
          workoutCount: 0,
          workoutDuration: 0,
          caloriesBurned: 0,

          // Nutrition
          nutritionCalories: 0,
          protein: 0,
          carbs: 0,
          fats: 0,
          nutritionRecords: 0,

          // Water
          water: 0,
          waterRecords: 0,

          // Sleep
          sleepHours: 0,
          sleepQuality: 0,
          sleepRecords: 0,

          // BMI
          bmi: null,
          bmiCategory: "Unknown",
          bmiRecords: 0

        }
      )

    }

    return dailyMap.get(dateKey)
  }


  // ==========================================================
  // STEPS
  // ==========================================================

  for (const record of userData.steps || []) {

    const dateKey = getDateKey(record.date)

    const day = ensureDay(dateKey)

    if (!day) {
      continue
    }


    day.steps += safeNumber(
      record.steps
    )


    const recordGoal = safeNumber(
      record.goal,
      0
    )


    if (recordGoal > 0) {

      day.stepGoal = recordGoal

    }


    day.stepRecords += 1
  }


  // ==========================================================
  // WORKOUTS
  // ==========================================================

  for (const record of userData.workouts || []) {

    const dateKey = getDateKey(record.date)

    const day = ensureDay(dateKey)

    if (!day) {
      continue
    }


    day.workoutCount += 1


    day.workoutDuration += safeNumber(
      record.duration
    )


    day.caloriesBurned += safeNumber(
      record.caloriesBurned
    )

  }


  // ==========================================================
  // NUTRITION
  // ==========================================================

  for (const record of userData.nutrition || []) {

    const dateKey = getDateKey(record.date)

    const day = ensureDay(dateKey)

    if (!day) {
      continue
    }


    day.nutritionCalories += safeNumber(
      record.calories
    )


    day.protein += safeNumber(
      record.protein
    )


    day.carbs += safeNumber(
      record.carbs
    )


    day.fats += safeNumber(
      record.fats
    )


    day.nutritionRecords += 1
  }


  // ==========================================================
  // WATER
  // ==========================================================

  for (const record of userData.water || []) {

    const dateKey = getDateKey(record.date)

    const day = ensureDay(dateKey)

    if (!day) {
      continue
    }


    day.water += safeNumber(
      record.amount
    )


    day.waterRecords += 1
  }


  // ==========================================================
  // SLEEP
  // ==========================================================

  for (const record of userData.sleep || []) {

    const dateKey = getDateKey(record.date)

    const day = ensureDay(dateKey)

    if (!day) {
      continue
    }


    day.sleepHours += safeNumber(
      record.hours
    )


    const qualityScore =
      encodeSleepQuality(
        record.quality
      )


    day.sleepQuality =
      Math.max(
        day.sleepQuality,
        qualityScore
      )


    day.sleepRecords += 1
  }


  // ==========================================================
  // BMI
  // ==========================================================

  for (const record of userData.bmi || []) {

    const dateKey = getDateKey(record.date)

    const day = ensureDay(dateKey)

    if (!day) {
      continue
    }


    const bmiValue = Number(
      record.bmi
    )


    if (Number.isFinite(bmiValue)) {

      day.bmi = bmiValue

    }


    day.bmiCategory =
      normalizeText(
        record.category,
        "Unknown"
      )


    day.bmiRecords += 1
  }


  return dailyMap
}


// ============================================================
// CREATE FEATURES
// ============================================================

const createFeatures = () => {

  console.log(
    "\nStarting FitSync feature engineering..."
  )


  // ----------------------------------------------------------
  // LOAD DATA
  // ----------------------------------------------------------

  const rawData = loadRawData()


  const featureDataset = []


  // ==========================================================
  // PROCESS EACH USER
  // ==========================================================

  for (const userData of rawData) {

    const profile =
      userData.profile || {}


    const dailyMap =
      createDailyMap(userData)


    // ========================================================
    // CREATE DAILY FEATURE ROWS
    // ========================================================

    for (const day of dailyMap.values()) {

      // ------------------------------------------------------
      // PROFILE
      // ------------------------------------------------------

      const age =
        safeNumber(
          profile.age
        )


      const height =
        safeNumber(
          profile.height
        )


      const weight =
        safeNumber(
          profile.weight
        )


      const gender =
        normalizeText(
          profile.gender
        )


      const goal =
        normalizeText(
          profile.goal
        )


      // ------------------------------------------------------
      // TARGET VALUES FROM USER PROFILE
      // ------------------------------------------------------

      const targetCalories =
        safeNumber(
          profile.targetCalories
        )


      const targetWater =
        safeNumber(
          profile.targetWater
        )


      const targetSleep =
        safeNumber(
          profile.targetSleep
        )


      // ------------------------------------------------------
      // STEP COMPLETION
      // ------------------------------------------------------

      const stepCompletion =
        day.stepGoal > 0
          ? day.steps / day.stepGoal
          : 0


      // ------------------------------------------------------
      // WATER COMPLETION
      // ------------------------------------------------------

      const waterCompletion =
        targetWater > 0
          ? day.water / targetWater
          : 0


      // ------------------------------------------------------
      // SLEEP COMPLETION
      // ------------------------------------------------------

      const sleepCompletion =
        targetSleep > 0
          ? day.sleepHours / targetSleep
          : 0


      // ------------------------------------------------------
      // CALORIE RATIO
      // ------------------------------------------------------

      const calorieRatio =
        targetCalories > 0
          ? day.nutritionCalories /
            targetCalories
          : 0


      // ------------------------------------------------------
      // CALORIE BALANCE
      // ------------------------------------------------------

      const calorieBalance =
        day.caloriesBurned -
        day.nutritionCalories


      // ------------------------------------------------------
      // BMI
      // ------------------------------------------------------

      let calculatedBMI = day.bmi


      if (
        calculatedBMI === null &&
        height > 0 &&
        weight > 0
      ) {

        const heightInMeters =
          height > 3
            ? height / 100
            : height


        if (heightInMeters > 0) {

          calculatedBMI =
            weight /
            (
              heightInMeters *
              heightInMeters
            )

        }

      }


      // ======================================================
      // FINAL FEATURE ROW
      // ======================================================

      featureDataset.push({

        // ----------------------------------------------------
        // IDENTIFICATION
        // ----------------------------------------------------

        userId:
          userData.userId,

        date:
          day.date,


        // ----------------------------------------------------
        // USER PROFILE
        // ----------------------------------------------------

        age,

        gender,

        height,

        weight,

        goal,


        // ----------------------------------------------------
        // USER TARGETS
        // ----------------------------------------------------

        targetCalories,

        targetWater,

        targetSleep,


        // ----------------------------------------------------
        // STEPS
        // ----------------------------------------------------

        steps:
          day.steps,

        stepGoal:
          day.stepGoal,

        stepCompletion:
          Number(
            stepCompletion.toFixed(4)
          ),

        stepRecords:
          day.stepRecords,


        // ----------------------------------------------------
        // WORKOUT
        // ----------------------------------------------------

        workoutCount:
          day.workoutCount,

        workoutDuration:
          day.workoutDuration,

        caloriesBurned:
          day.caloriesBurned,


        // ----------------------------------------------------
        // NUTRITION
        // ----------------------------------------------------

        nutritionCalories:
          day.nutritionCalories,

        protein:
          day.protein,

        carbs:
          day.carbs,

        fats:
          day.fats,

        nutritionRecords:
          day.nutritionRecords,


        // ----------------------------------------------------
        // WATER
        // ----------------------------------------------------

        water:
          day.water,

        waterCompletion:
          Number(
            waterCompletion.toFixed(4)
          ),

        waterRecords:
          day.waterRecords,


        // ----------------------------------------------------
        // SLEEP
        // ----------------------------------------------------

        sleepHours:
          day.sleepHours,

        sleepQuality:
          day.sleepQuality,

        sleepCompletion:
          Number(
            sleepCompletion.toFixed(4)
          ),

        sleepRecords:
          day.sleepRecords,


        // ----------------------------------------------------
        // BMI
        // ----------------------------------------------------

        bmi:
          calculatedBMI === null
            ? null
            : Number(
                calculatedBMI.toFixed(2)
              ),

        bmiCategory:
          day.bmiCategory,

        bmiRecords:
          day.bmiRecords,


        // ----------------------------------------------------
        // DERIVED FEATURE
        // ----------------------------------------------------

        calorieRatio:
          Number(
            calorieRatio.toFixed(4)
          ),

        calorieBalance:
          calorieBalance

      })

    }

  }


  // ==========================================================
  // SORT DATASET
  // ==========================================================

  featureDataset.sort(
    (a, b) => {

      if (a.userId !== b.userId) {

        return a.userId.localeCompare(
          b.userId
        )

      }

      return a.date.localeCompare(
        b.date
      )

    }
  )


  // ==========================================================
  // SAVE FEATURE DATASET
  // ==========================================================

  fs.writeFileSync(

    outputFile,

    JSON.stringify(
      featureDataset,
      null,
      2
    ),

    "utf-8"

  )


  // ==========================================================
  // DATASET SUMMARY
  // ==========================================================

  const uniqueUsers =
    new Set(
      featureDataset.map(
        row => row.userId
      )
    )


  const uniqueDates =
    new Set(
      featureDataset.map(
        row => row.date
      )
    )


  // ==========================================================
  // COUNT MISSING VALUES
  // ==========================================================

  let missingBMI = 0
  let missingSteps = 0
  let missingWorkout = 0
  let missingNutrition = 0
  let missingWater = 0
  let missingSleep = 0


  for (const row of featureDataset) {

    if (row.bmi === null) {
      missingBMI += 1
    }

    if (row.stepRecords === 0) {
      missingSteps += 1
    }

    if (row.workoutCount === 0) {
      missingWorkout += 1
    }

    if (row.nutritionRecords === 0) {
      missingNutrition += 1
    }

    if (row.waterRecords === 0) {
      missingWater += 1
    }

    if (row.sleepRecords === 0) {
      missingSleep += 1
    }

  }


  // ==========================================================
  // DISPLAY SUMMARY
  // ==========================================================

  console.log(
    "\n=========================================="
  )

  console.log(
    "FITSync ML FEATURE DATASET"
  )

  console.log(
    "=========================================="
  )

  console.log(
    `Users              : ${uniqueUsers.size}`
  )

  console.log(
    `Daily records      : ${featureDataset.length}`
  )

  console.log(
    `Unique dates       : ${uniqueDates.size}`
  )

  console.log(
    `Features per row   : ${
      Object.keys(
        featureDataset[0] || {}
      ).length
    }`
  )

  console.log(
    "------------------------------------------"
  )

  console.log(
    `Missing BMI        : ${missingBMI}`
  )

  console.log(
    `Days without steps : ${missingSteps}`
  )

  console.log(
    `Days without workout: ${missingWorkout}`
  )

  console.log(
    `Days without nutrition: ${missingNutrition}`
  )

  console.log(
    `Days without water : ${missingWater}`
  )

  console.log(
    `Days without sleep : ${missingSleep}`
  )

  console.log(
    "=========================================="
  )


  console.log(
    "\nFeature dataset created successfully:"
  )

  console.log(
    outputFile
  )


  console.log(
    "\nPhase 3 - Step 2 completed."
  )

}


// ============================================================
// RUN
// ============================================================

try {

  createFeatures()

} catch (error) {

  console.error(
    "\nFeature engineering failed:"
  )

  console.error(
    error.message
  )

}