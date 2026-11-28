const fs = require("fs")
const path = require("path")

const {
  RandomForestClassifier
} = require("ml-random-forest")


// ============================================================
// FILE PATHS
// ============================================================

const inputFile = path.join(
  __dirname,
  "../data/training-dataset.json"
)

const modelDirectory = path.join(
  __dirname,
  "../models"
)

const modelFile = path.join(
  modelDirectory,
  "activity-model.json"
)

const metadataFile = path.join(
  modelDirectory,
  "activity-model-metadata.json"
)


// ============================================================
// ML FEATURES
// ============================================================

const featureNames = [

  "age",
  "height",
  "weight",

  "targetCalories",
  "targetWater",
  "targetSleep",

  "steps",
  "stepGoal",
  "stepCompletion",

  "workoutCount",
  "workoutDuration",
  "caloriesBurned",

  "nutritionCalories",
  "protein",
  "carbs",
  "fats",

  "water",
  "waterCompletion",

  "sleepHours",
  "sleepQuality",
  "sleepCompletion",

  "bmi",

  "calorieRatio",
  "calorieBalance"

]


// ============================================================
// LOAD TRAINING DATA
// ============================================================

const loadTrainingData = () => {

  if (!fs.existsSync(inputFile)) {

    throw new Error(
      "training-dataset.json was not found. Please run defineTarget.js first."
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
// ENCODE GENDER
// ============================================================

const encodeGender = (gender) => {

  const value = String(
    gender || ""
  )
    .toLowerCase()
    .trim()


  if (value === "male") {
    return 1
  }

  if (value === "female") {
    return 2
  }

  return 0
}


// ============================================================
// ENCODE GOAL
// ============================================================

const encodeGoal = (goal) => {

  const value = String(
    goal || ""
  )
    .toLowerCase()
    .trim()


  if (
    value.includes("weight") &&
    value.includes("loss")
  ) {
    return 1
  }


  if (
    value.includes("weight") &&
    value.includes("gain")
  ) {
    return 2
  }


  if (
    value.includes("muscle")
  ) {
    return 3
  }


  if (
    value.includes("fitness")
  ) {
    return 4
  }


  if (
    value.includes("maintain")
  ) {
    return 5
  }


  return 0
}


// ============================================================
// ENCODE ACTIVITY TARGET
// ============================================================

const encodeTarget = (activityLevel) => {

  if (activityLevel === "Low") {
    return 0
  }


  if (activityLevel === "Moderate") {
    return 1
  }


  if (activityLevel === "High") {
    return 2
  }


  return null
}


// ============================================================
// CONVERT DATA ROW INTO FEATURE VECTOR
// ============================================================

const rowToFeatures = (row) => {

  return [

    // --------------------------------------------------------
    // PROFILE
    // --------------------------------------------------------

    safeNumber(row.age),

    safeNumber(row.height),

    safeNumber(row.weight),


    // --------------------------------------------------------
    // USER TARGETS
    // --------------------------------------------------------

    safeNumber(row.targetCalories),

    safeNumber(row.targetWater),

    safeNumber(row.targetSleep),


    // --------------------------------------------------------
    // ACTIVITY
    // --------------------------------------------------------

    safeNumber(row.steps),

    safeNumber(row.stepGoal),

    safeNumber(row.stepCompletion),

    safeNumber(row.workoutCount),

    safeNumber(row.workoutDuration),

    safeNumber(row.caloriesBurned),


    // --------------------------------------------------------
    // NUTRITION
    // --------------------------------------------------------

    safeNumber(row.nutritionCalories),

    safeNumber(row.protein),

    safeNumber(row.carbs),

    safeNumber(row.fats),


    // --------------------------------------------------------
    // WATER
    // --------------------------------------------------------

    safeNumber(row.water),

    safeNumber(row.waterCompletion),


    // --------------------------------------------------------
    // SLEEP
    // --------------------------------------------------------

    safeNumber(row.sleepHours),

    safeNumber(row.sleepQuality),

    safeNumber(row.sleepCompletion),


    // --------------------------------------------------------
    // BMI
    // --------------------------------------------------------

    safeNumber(row.bmi),


    // --------------------------------------------------------
    // DERIVED FEATURES
    // --------------------------------------------------------

    safeNumber(row.calorieRatio),

    safeNumber(row.calorieBalance)

  ]
}


// ============================================================
// VALIDATE DATASET
// ============================================================

const validateDataset = (data) => {

  if (!Array.isArray(data)) {

    throw new Error(
      "Training dataset must be an array."
    )

  }


  if (data.length === 0) {

    throw new Error(
      "Training dataset is empty."
    )

  }


  const validClasses = new Set(
    data
      .map(row => row.activityLevel)
      .filter(
        value =>
          value === "Low" ||
          value === "Moderate" ||
          value === "High"
      )
  )


  console.log(
    `Training records available: ${data.length}`
  )

  console.log(
    `Target classes available: ${[
      ...validClasses
    ].join(", ")}`
  )


  if (validClasses.size < 2) {

    throw new Error(
      "At least two target classes are required for classification."
    )

  }


  if (data.length < 10) {

    console.warn(
      "\nWARNING:"
    )

    console.warn(
      "The current dataset contains fewer than 10 records."
    )

    console.warn(
      "The model will be trained only to verify the ML pipeline."
    )

    console.warn(
      "Its performance must NOT be treated as a research result."
    )

  }

}


// ============================================================
// TRAIN MODEL
// ============================================================

const trainModel = () => {

  console.log(
    "\nStarting FitSync Activity Level Model Training..."
  )


  // ==========================================================
  // LOAD DATA
  // ==========================================================

  const data =
    loadTrainingData()


  // ==========================================================
  // VALIDATE DATA
  // ==========================================================

  validateDataset(
    data
  )


  // ==========================================================
  // PREPARE TRAINING DATA
  // ==========================================================

  const trainingSet = []

  const trainingValues = []


  for (
    const row of data
  ) {

    const target =
      encodeTarget(
        row.activityLevel
      )


    if (target === null) {
      continue
    }


    trainingSet.push(
      rowToFeatures(row)
    )


    trainingValues.push(
      target
    )

  }


  // ==========================================================
  // TARGET DISTRIBUTION
  // ==========================================================

  const classCounts = {

    Low: 0,

    Moderate: 0,

    High: 0

  }


  for (
    const target of trainingValues
  ) {

    if (target === 0) {
      classCounts.Low++
    }

    else if (target === 1) {
      classCounts.Moderate++
    }

    else if (target === 2) {
      classCounts.High++
    }

  }


  console.log(
    "\nTarget distribution:"
  )

  console.log(
    `Low       : ${classCounts.Low}`
  )

  console.log(
    `Moderate  : ${classCounts.Moderate}`
  )

  console.log(
    `High      : ${classCounts.High}`
  )


  // ==========================================================
  // CHECK TRAINING DATA
  // ==========================================================

  if (
    trainingSet.length < 2
  ) {

    throw new Error(
      "Not enough valid training records."
    )

  }


  if (
    new Set(trainingValues).size < 2
  ) {

    throw new Error(
      "Training data contains fewer than two target classes."
    )

  }


  // ==========================================================
  // RANDOM FOREST CONFIGURATION
  // ==========================================================

  const options = {

    seed: 42,

    maxFeatures: 0.7,

    replacement: false,

    nEstimators: 5

  }


  console.log(
    "\nRandom Forest configuration:"
  )

  console.log(
    `Number of trees : ${options.nEstimators}`
  )

  console.log(
    `Max features    : ${options.maxFeatures}`
  )

  console.log(
    `Replacement     : ${options.replacement}`
  )

  console.log(
    `Seed            : ${options.seed}`
  )


  // ==========================================================
  // CREATE CLASSIFIER
  // ==========================================================

  const classifier =
    new RandomForestClassifier(
      options
    )


  // ==========================================================
  // TRAIN MODEL
  // ==========================================================

  console.log(
    "\nTraining Random Forest model..."
  )


  classifier.train(
    trainingSet,
    trainingValues
  )


  console.log(
    "Random Forest training completed."
  )


  // ==========================================================
  // TRAINING PREDICTIONS
  // ==========================================================

  const predictions =
    classifier.predict(
      trainingSet
    )


  // ==========================================================
  // TRAINING ACCURACY
  // ==========================================================

  let correctPredictions = 0


  for (
    let i = 0;
    i < trainingValues.length;
    i++
  ) {

    if (
      predictions[i] ===
      trainingValues[i]
    ) {

      correctPredictions++
    }

  }


  const trainingAccuracy =
    trainingValues.length > 0
      ? correctPredictions /
        trainingValues.length
      : 0


  // ==========================================================
  // CREATE MODEL DIRECTORY
  // ==========================================================

  if (
    !fs.existsSync(
      modelDirectory
    )
  ) {

    fs.mkdirSync(
      modelDirectory,
      {
        recursive: true
      }
    )

  }


  // ==========================================================
  // SAVE MODEL
  // ==========================================================

  const modelJSON =
    classifier.toJSON()


  fs.writeFileSync(

    modelFile,

    JSON.stringify(
      modelJSON,
      null,
      2
    ),

    "utf-8"

  )


  // ==========================================================
  // SAVE MODEL METADATA
  // ==========================================================

  const metadata = {

    modelName:
      "FitSync Activity Level Model",

    algorithm:
      "Random Forest Classifier",

    predictionTarget:
      "Next-Day Activity Level",

    targetEncoding: {

      Low: 0,

      Moderate: 1,

      High: 2

    },

    featureNames,

    numberOfFeatures:
      featureNames.length,

    trainingRecords:
      trainingSet.length,

    classDistribution:
      classCounts,

    hyperparameters:
      options,

    trainingAccuracy:
      Number(
        trainingAccuracy.toFixed(4)
      ),

    trainingAccuracyPercentage:
      Number(
        (
          trainingAccuracy * 100
        ).toFixed(2)
      ),

    correctPredictions,

    note:
      "Training accuracy is used only for pipeline verification because the current dataset is too small for research-grade evaluation."

  }


  fs.writeFileSync(

    metadataFile,

    JSON.stringify(
      metadata,
      null,
      2
    ),

    "utf-8"

  )


  // ==========================================================
  // DISPLAY RESULTS
  // ==========================================================

  console.log(
    "\n=========================================="
  )

  console.log(
    "FITSync ACTIVITY ML MODEL"
  )

  console.log(
    "=========================================="
  )

  console.log(
    `Algorithm          : Random Forest`
  )

  console.log(
    `Training records   : ${trainingSet.length}`
  )

  console.log(
    `Features           : ${featureNames.length}`
  )

  console.log(
    `Low samples        : ${classCounts.Low}`
  )

  console.log(
    `Moderate samples   : ${classCounts.Moderate}`
  )

  console.log(
    `High samples       : ${classCounts.High}`
  )

  console.log(
    `Correct predictions: ${correctPredictions}`
  )

  console.log(
    `Training accuracy  : ${(
      trainingAccuracy * 100
    ).toFixed(2)}%`
  )

  console.log(
    "=========================================="
  )


  console.log(
    "\nModel saved successfully:"
  )

  console.log(
    modelFile
  )


  console.log(
    "\nModel metadata saved successfully:"
  )

  console.log(
    metadataFile
  )


  console.log(
    "\nPhase 3 - Step 4 completed."
  )

}


// ============================================================
// RUN
// ============================================================

try {

  trainModel()

}

catch (error) {

  console.error(
    "\nModel training failed:"
  )

  console.error(
    error.message
  )

  process.exit(1)

}