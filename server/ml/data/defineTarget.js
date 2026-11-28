const fs = require("fs")
const path = require("path")


// ============================================================
// FILE PATHS
// ============================================================

const inputFile = path.join(
  __dirname,
  "features-dataset.json"
)

const outputFile = path.join(
  __dirname,
  "training-dataset.json"
)


// ============================================================
// LOAD FEATURE DATASET
// ============================================================

const loadFeatureData = () => {

  if (!fs.existsSync(inputFile)) {

    throw new Error(
      "features-dataset.json was not found. Run createFeatures.js first."
    )

  }

  const data = fs.readFileSync(
    inputFile,
    "utf-8"
  )

  return JSON.parse(data)
}


// ============================================================
// SAFE NUMBER
// ============================================================

const safeNumber = (
  value,
  defaultValue = 0
) => {

  const number = Number(value)

  if (Number.isFinite(number)) {
    return number
  }

  return defaultValue
}


// ============================================================
// ACTIVITY LEVEL
// ============================================================

const getActivityLevel = (
  steps,
  stepGoal
) => {

  const safeSteps =
    safeNumber(steps)

  const safeGoal =
    safeNumber(stepGoal)


  if (safeGoal <= 0) {
    return null
  }


  const completion =
    safeSteps / safeGoal


  if (completion < 0.50) {

    return "Low"

  }


  if (completion < 1.00) {

    return "Moderate"

  }


  return "High"
}


// ============================================================
// SORT DATA
// ============================================================

const sortByUserAndDate = (
  data
) => {

  return [...data].sort(
    (a, b) => {

      if (
        a.userId !== b.userId
      ) {

        return a.userId.localeCompare(
          b.userId
        )

      }

      return a.date.localeCompare(
        b.date
      )

    }
  )
}


// ============================================================
// CREATE TRAINING DATASET
// ============================================================

const createTrainingDataset = () => {

  console.log(
    "\nStarting ML target definition..."
  )


  const featureData =
    loadFeatureData()


  const sortedData =
    sortByUserAndDate(
      featureData
    )


  const trainingDataset = []


  // ==========================================================
  // GROUP RECORDS BY USER
  // ==========================================================

  const userGroups = new Map()


  for (
    const row of sortedData
  ) {

    if (
      !userGroups.has(
        row.userId
      )
    ) {

      userGroups.set(
        row.userId,
        []
      )

    }


    userGroups
      .get(row.userId)
      .push(row)

  }


  // ==========================================================
  // CREATE SUPERVISED LEARNING ROWS
  // ==========================================================

  for (
    const [
      userId,
      records
    ] of userGroups
  ) {

    for (
      let i = 0;
      i < records.length - 1;
      i++
    ) {

      const current =
        records[i]

      const next =
        records[i + 1]


      // ------------------------------------------------------
      // CALCULATE NEXT-DAY TARGET
      // ------------------------------------------------------

      const target =
        getActivityLevel(
          next.steps,
          next.stepGoal
        )


      if (!target) {
        continue
      }


      // ------------------------------------------------------
      // INPUT FEATURES
      //
      // IMPORTANT:
      // We use CURRENT/PREVIOUS data only.
      // NEXT DAY STEPS ARE NOT INCLUDED.
      // ------------------------------------------------------

      trainingDataset.push({

        userId,

        date:
          current.date,

        targetDate:
          next.date,


        // ----------------------------------------------------
        // PROFILE
        // ----------------------------------------------------

        age:
          safeNumber(
            current.age
          ),

        height:
          safeNumber(
            current.height
          ),

        weight:
          safeNumber(
            current.weight
          ),

        gender:
          current.gender,

        goal:
          current.goal,


        // ----------------------------------------------------
        // TARGETS
        // ----------------------------------------------------

        targetCalories:
          safeNumber(
            current.targetCalories
          ),

        targetWater:
          safeNumber(
            current.targetWater
          ),

        targetSleep:
          safeNumber(
            current.targetSleep
          ),


        // ----------------------------------------------------
        // ACTIVITY
        // ----------------------------------------------------

        steps:
          safeNumber(
            current.steps
          ),

        stepGoal:
          safeNumber(
            current.stepGoal
          ),

        stepCompletion:
          safeNumber(
            current.stepCompletion
          ),

        workoutCount:
          safeNumber(
            current.workoutCount
          ),

        workoutDuration:
          safeNumber(
            current.workoutDuration
          ),

        caloriesBurned:
          safeNumber(
            current.caloriesBurned
          ),


        // ----------------------------------------------------
        // NUTRITION
        // ----------------------------------------------------

        nutritionCalories:
          safeNumber(
            current.nutritionCalories
          ),

        protein:
          safeNumber(
            current.protein
          ),

        carbs:
          safeNumber(
            current.carbs
          ),

        fats:
          safeNumber(
            current.fats
          ),


        // ----------------------------------------------------
        // WATER
        // ----------------------------------------------------

        water:
          safeNumber(
            current.water
          ),

        waterCompletion:
          safeNumber(
            current.waterCompletion
          ),


        // ----------------------------------------------------
        // SLEEP
        // ----------------------------------------------------

        sleepHours:
          safeNumber(
            current.sleepHours
          ),

        sleepQuality:
          safeNumber(
            current.sleepQuality
          ),

        sleepCompletion:
          safeNumber(
            current.sleepCompletion
          ),


        // ----------------------------------------------------
        // BMI
        // ----------------------------------------------------

        bmi:
          current.bmi,

        bmiCategory:
          current.bmiCategory,


        // ----------------------------------------------------
        // DERIVED
        // ----------------------------------------------------

        calorieRatio:
          safeNumber(
            current.calorieRatio
          ),

        calorieBalance:
          safeNumber(
            current.calorieBalance
          ),


        // ----------------------------------------------------
        // ML TARGET
        // ----------------------------------------------------

        activityLevel:
          target

      })

    }

  }


  // ==========================================================
  // SAVE TRAINING DATASET
  // ==========================================================

  fs.writeFileSync(

    outputFile,

    JSON.stringify(
      trainingDataset,
      null,
      2
    ),

    "utf-8"

  )


  // ==========================================================
  // COUNT TARGET CLASSES
  // ==========================================================

  let low = 0
  let moderate = 0
  let high = 0


  for (
    const row of trainingDataset
  ) {

    if (
      row.activityLevel === "Low"
    ) {

      low++

    }

    else if (
      row.activityLevel === "Moderate"
    ) {

      moderate++

    }

    else if (
      row.activityLevel === "High"
    ) {

      high++

    }

  }


  // ==========================================================
  // DISPLAY SUMMARY
  // ==========================================================

  const users =
    new Set(
      trainingDataset.map(
        row => row.userId
      )
    )


  console.log(
    "\n=========================================="
  )

  console.log(
    "FITSync ML TRAINING DATASET"
  )

  console.log(
    "=========================================="
  )

  console.log(
    `Users              : ${users.size}`
  )

  console.log(
    `Training records   : ${trainingDataset.length}`
  )

  console.log(
    "------------------------------------------"
  )

  console.log(
    `Low activity       : ${low}`
  )

  console.log(
    `Moderate activity  : ${moderate}`
  )

  console.log(
    `High activity      : ${high}`
  )

  console.log(
    "=========================================="
  )


  console.log(
    "\nTarget definition:"
  )

  console.log(
    "Low      = < 50% of next-day step goal"
  )

  console.log(
    "Moderate = 50% to < 100% of next-day step goal"
  )

  console.log(
    "High     = >= 100% of next-day step goal"
  )


  console.log(
    "\nTraining dataset created:"
  )

  console.log(
    outputFile
  )


  console.log(
    "\nPhase 3 - Step 3 completed."
  )

}


// ============================================================
// RUN
// ============================================================

try {

  createTrainingDataset()

}

catch (error) {

  console.error(
    "\nTarget definition failed:"
  )

  console.error(
    error.message
  )

}