const fs = require("fs");
const path = require("path");

const {
  RandomForestClassifier,
} = require("ml-random-forest");

// --------------------------------------------------
// MODEL PATH
// --------------------------------------------------

const modelPath = path.join(
  __dirname,
  "../models/activity-model.json"
);

// --------------------------------------------------
// FEATURE ORDER
// --------------------------------------------------
// IMPORTANT:
// This order must remain exactly the same as the
// training feature order.
// --------------------------------------------------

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
  "calorieBalance",
];

// --------------------------------------------------
// ACTIVITY LABELS
// --------------------------------------------------

const activityLabels = [
  "Low",
  "Moderate",
  "High",
];

// --------------------------------------------------
// LOAD TRAINED MODEL
// --------------------------------------------------

function loadModel() {
  if (!fs.existsSync(modelPath)) {
    throw new Error(
      `Trained model not found at: ${modelPath}`
    );
  }

  const modelJSON = JSON.parse(
    fs.readFileSync(modelPath, "utf8")
  );

  return RandomForestClassifier.load(
    modelJSON
  );
}

// --------------------------------------------------
// CREATE FEATURE VECTOR
// --------------------------------------------------

function createFeatureVector(data) {
  return featureNames.map((feature) => {

    const value = Number(
      data[feature]
    );

    if (!Number.isFinite(value)) {
      return 0;
    }

    return value;
  });
}

// --------------------------------------------------
// PREDICT ACTIVITY
// --------------------------------------------------

function predictActivity(data) {

  if (!data || typeof data !== "object") {
    throw new Error(
      "Valid user data is required for activity prediction."
    );
  }

  const model = loadModel();

  const features =
    createFeatureVector(data);

  // Safety check
  if (features.length !== featureNames.length) {
    throw new Error(
      `Feature count mismatch. Expected ${featureNames.length}, received ${features.length}.`
    );
  }

  const prediction =
    model.predict([
      features,
    ]);

  const predictedClass =
    prediction[0];

  const activityLevel =
    activityLabels[predictedClass];

  if (!activityLevel) {
    throw new Error(
      `Invalid prediction class returned by model: ${predictedClass}`
    );
  }

  return {
    activityLevel,
    classIndex: predictedClass,
    featureCount: features.length,
  };
}

// --------------------------------------------------
// EXPORT
// --------------------------------------------------
// This allows mlController.js to use:
//
// predictActivity(mlInput)
// --------------------------------------------------

module.exports = {
  predictActivity,
};

// --------------------------------------------------
// STANDALONE TEST
// --------------------------------------------------
// This section runs only when this file itself
// is executed directly.
//
// It will NOT run when mlController.js imports it.
// --------------------------------------------------

if (require.main === module) {

  const sampleUserData = {

    age: 22,
    height: 167,
    weight: 72,

    targetCalories: 2500,
    targetWater: 4,
    targetSleep: 8,

    steps: 4000,
    stepGoal: 8000,
    stepCompletion: 0.5,

    workoutCount: 0,
    workoutDuration: 0,
    caloriesBurned: 0,

    nutritionCalories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,

    water: 0,
    waterCompletion: 0,

    sleepHours: 0,
    sleepQuality: 0,
    sleepCompletion: 0,

    bmi: 25.82,

    calorieRatio: 0,
    calorieBalance: 0,
  };

  try {

    console.log(
      "Starting FitSync activity prediction..."
    );

    const result =
      predictActivity(
        sampleUserData
      );

    console.log(
      "\nPrediction result:"
    );

    console.log(
      JSON.stringify(
        result,
        null,
        2
      )
    );

    console.log(
      "\nPhase 3 - Step 6 prediction pipeline test completed."
    );

  } catch (error) {

    console.error(
      "\nPrediction failed:"
    );

    console.error(
      error.message
    );

    process.exit(1);
  }
}