const fs = require("fs");
const path = require("path");

const {
  RandomForestClassifier,
} = require("ml-random-forest");

console.log("Starting FitSync ML model evaluation...\n");

// --------------------------------------------------
// File paths
// --------------------------------------------------

const trainingDataPath = path.join(
  __dirname,
  "../data/training-dataset.json"
);

const modelPath = path.join(
  __dirname,
  "../models/activity-model.json"
);

const reportPath = path.join(
  __dirname,
  "activity-model-evaluation.json"
);

// --------------------------------------------------
// Load dataset
// --------------------------------------------------

if (!fs.existsSync(trainingDataPath)) {
  console.error("Training dataset not found:");
  console.error(trainingDataPath);
  process.exit(1);
}

const trainingData = JSON.parse(
  fs.readFileSync(trainingDataPath, "utf8")
);

console.log(`Total records in dataset: ${trainingData.length}\n`);

// --------------------------------------------------
// Feature definition
// --------------------------------------------------
// IMPORTANT:
// This order must match trainActivityModel.js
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
// Create feature vectors
// --------------------------------------------------

const validData = [];

for (const record of trainingData) {
  const features = featureNames.map(
    (feature) => Number(record[feature]) || 0
  );

  const target = record.activityLevel;

  if (
    target === "Low" ||
    target === "Moderate" ||
    target === "High"
  ) {
    validData.push({
      ...record,
      features,
      target,
    });
  }
}

console.log(`Valid records: ${validData.length}\n`);

// --------------------------------------------------
// Class distribution
// --------------------------------------------------

const classDistribution = {
  Low: 0,
  Moderate: 0,
  High: 0,
};

validData.forEach((record) => {
  classDistribution[record.target]++;
});

console.log("Class distribution:");
console.log(`Low       : ${classDistribution.Low}`);
console.log(`Moderate  : ${classDistribution.Moderate}`);
console.log(`High      : ${classDistribution.High}\n`);

// --------------------------------------------------
// Feature validation
// --------------------------------------------------

const featureLengths = [
  ...new Set(
    validData.map(
      (record) => record.features.length
    )
  ),
];

console.log(
  `Features per record: ${
    featureLengths.length === 1
      ? featureLengths[0]
      : "inconsistent"
  }\n`
);

// --------------------------------------------------
// Dataset limitations
// --------------------------------------------------

const MIN_EVALUATION_RECORDS = 20;

const numberOfClasses = Object.values(
  classDistribution
).filter((count) => count > 0).length;

const enoughRecords =
  validData.length >= MIN_EVALUATION_RECORDS;

const enoughClasses =
  numberOfClasses >= 2;

const consistentFeatures =
  featureLengths.length === 1 &&
  featureLengths[0] === featureNames.length;

// --------------------------------------------------
// Stop safely if data is insufficient
// --------------------------------------------------

if (
  !enoughRecords ||
  !enoughClasses ||
  !consistentFeatures
) {
  console.log("==========================================");
  console.log("MODEL EVALUATION STATUS");
  console.log("==========================================\n");

  console.log("Evaluation skipped safely.\n");

  if (!enoughRecords) {
    console.log(
      `Only ${validData.length} records are available.`
    );

    console.log(
      `At least ${MIN_EVALUATION_RECORDS} real records are required for this evaluation stage.\n`
    );
  }

  if (!enoughClasses) {
    console.log(
      "At least two target classes are required.\n"
    );
  }

  if (!consistentFeatures) {
    console.log(
      `Expected ${featureNames.length} features per record.`
    );

    console.log(
      `Detected feature dimensions: ${featureLengths.join(", ")}\n`
    );
  }

  console.log("Current dataset:");
  console.log(`Records  : ${validData.length}`);
  console.log(`Classes  : ${numberOfClasses}`);
  console.log(`Features : ${featureNames.length}`);

  console.log(
    "\nThis is NOT a model failure."
  );

  console.log(
    "The current real dataset is too small for reliable model evaluation."
  );

  console.log(
    "No artificial data will be created."
  );

  // ------------------------------------------------
  // Save evaluation report
  // ------------------------------------------------

  const report = {
    model: "Random Forest Classifier",

    target: "Next-Day Activity Level",

    evaluationStatus: "insufficient_data",

    totalRecords: validData.length,

    classDistribution,

    featureCount: featureNames.length,

    featureNames,

    minimumRecordsRequired:
      MIN_EVALUATION_RECORDS,

    metrics: {
      accuracy: null,
      precision: null,
      recall: null,
      f1Score: null,
    },

    message:
      "Evaluation skipped because the current real dataset is too small for reliable performance measurement.",

    recommendation:
      "Collect more real user-day records and perform proper cross-validation.",
  };

  fs.writeFileSync(
    reportPath,
    JSON.stringify(report, null, 2)
  );

  console.log(
    `\nEvaluation report saved to:\n${reportPath}`
  );

  console.log(
    "\nPhase 3 - Step 5 completed safely."
  );

  process.exit(0);
}

// --------------------------------------------------
// Proper evaluation
// --------------------------------------------------

console.log("==========================================");
console.log("Starting model evaluation...");
console.log("==========================================\n");

try {
  const features = validData.map(
    (record) => record.features
  );

  const targetEncoding = {
    Low: 0,
    Moderate: 1,
    High: 2,
  };

  const targets = validData.map(
    (record) =>
      targetEncoding[record.target]
  );

  console.log(
    `Training records: ${features.length}`
  );

  console.log(
    `Feature count: ${features[0].length}`
  );

  console.log("\nTraining evaluation model...");

  const classifier =
    new RandomForestClassifier({
      seed: 42,
      maxFeatures: 0.7,
      replacement: true,
      nEstimators: 25,
    });

  classifier.train(
    features,
    targets
  );

  const predictions =
    classifier.predict(features);

  // ------------------------------------------------
  // Calculate training accuracy
  // ------------------------------------------------

  let correct = 0;

  for (let i = 0; i < targets.length; i++) {
    if (predictions[i] === targets[i]) {
      correct++;
    }
  }

  const accuracy =
    correct / targets.length;

  console.log("\nEvaluation completed.");

  console.log(
    `Training-set accuracy: ${(accuracy * 100).toFixed(2)}%`
  );

  console.log(
    "\nWARNING:"
  );

  console.log(
    "This is training-set accuracy and must NOT be treated as final research performance."
  );

  // ------------------------------------------------
  // Save report
  // ------------------------------------------------

  const report = {
    model: "Random Forest Classifier",

    target: "Next-Day Activity Level",

    evaluationStatus: "completed",

    totalRecords: validData.length,

    classDistribution,

    featureCount: featureNames.length,

    featureNames,

    metrics: {
      trainingAccuracy:
        Number(accuracy.toFixed(4)),
    },

    warning:
      "Training-set accuracy is not a generalization metric. Final research evaluation should use proper cross-validation on a sufficiently large real dataset.",
  };

  fs.writeFileSync(
    reportPath,
    JSON.stringify(report, null, 2)
  );

  console.log(
    `\nEvaluation report saved to:\n${reportPath}`
  );

  console.log(
    "\nPhase 3 - Step 5 completed."
  );

} catch (error) {
  console.error(
    "\nModel evaluation failed:"
  );

  console.error(error.message);

  process.exit(1);
}