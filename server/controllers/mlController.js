const User = require("../models/User");
const Steps = require("../models/Steps");
const Workout = require("../models/Workout");
const Nutrition = require("../models/Nutrition");
const Sleep = require("../models/Sleep");
const Water = require("../models/Water");
const BMI = require("../models/BMI");

const {
  predictActivity,
} = require("../ml/prediction/predictActivity");

// --------------------------------------------------
// GET TODAY'S DATE
// --------------------------------------------------

const getToday = () => {
  return new Date().toISOString().split("T")[0];
};

// --------------------------------------------------
// ACTIVITY PREDICTION
// --------------------------------------------------

const getActivityPrediction = async (req, res) => {
  try {

    // IMPORTANT:
    // authMiddleware stores the authenticated
    // user's ID directly in req.user

    const userId = req.user;

    const today = getToday();

    // ------------------------------------------------
    // USER
    // ------------------------------------------------

    const user = await User.findById(userId).lean();

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ------------------------------------------------
    // TODAY'S DATA
    // ------------------------------------------------

    const steps = await Steps.findOne({
      user: userId,
      date: today,
    }).lean();

    const workoutRecords = await Workout.find({
      user: userId,
      date: today,
    }).lean();

    const nutritionRecords = await Nutrition.find({
      user: userId,
      date: today,
    }).lean();

    const sleep = await Sleep.findOne({
      user: userId,
      date: today,
    }).lean();

    const waterRecords = await Water.find({
      user: userId,
      date: today,
    }).lean();

    // ------------------------------------------------
    // LATEST BMI
    // ------------------------------------------------

    const bmi = await BMI.findOne({
      user: userId,
    })
      .sort({ date: -1 })
      .lean();

    // ------------------------------------------------
    // WORKOUT AGGREGATION
    // ------------------------------------------------

    const workoutCount =
      workoutRecords.length;

    const workoutDuration =
      workoutRecords.reduce(
        (total, workout) =>
          total +
          Number(workout.duration || 0),
        0
      );

    const caloriesBurned =
      workoutRecords.reduce(
        (total, workout) =>
          total +
          Number(workout.caloriesBurned || 0),
        0
      );

    // ------------------------------------------------
    // NUTRITION AGGREGATION
    // ------------------------------------------------

    const nutritionCalories =
      nutritionRecords.reduce(
        (total, meal) =>
          total +
          Number(meal.calories || 0),
        0
      );

    const protein =
      nutritionRecords.reduce(
        (total, meal) =>
          total +
          Number(meal.protein || 0),
        0
      );

    const carbs =
      nutritionRecords.reduce(
        (total, meal) =>
          total +
          Number(meal.carbs || 0),
        0
      );

    const fats =
      nutritionRecords.reduce(
        (total, meal) =>
          total +
          Number(meal.fats || 0),
        0
      );

    // ------------------------------------------------
    // WATER AGGREGATION
    // ------------------------------------------------

    const water =
      waterRecords.reduce(
        (total, record) =>
          total +
          Number(record.amount || 0),
        0
      );

    // ------------------------------------------------
    // PROFILE FEATURES
    // ------------------------------------------------

    const age =
      Number(user.age) || 0;

    const height =
      Number(user.height) || 0;

    const weight =
      Number(user.weight) || 0;

    const targetCalories =
      Number(user.targetCalories) || 0;

    const targetWater =
      Number(user.targetWater) || 0;

    const targetSleep =
      Number(user.targetSleep) || 0;

    // ------------------------------------------------
    // STEPS
    // ------------------------------------------------

    const currentSteps =
      Number(steps?.steps) || 0;

    const stepGoal =
      Number(steps?.goal) || 0;

    const stepCompletion =
      stepGoal > 0
        ? currentSteps / stepGoal
        : 0;

    // ------------------------------------------------
    // WATER
    // ------------------------------------------------

    const waterCompletion =
      targetWater > 0
        ? water / targetWater
        : 0;

    // ------------------------------------------------
    // SLEEP
    // ------------------------------------------------

    const sleepHours =
      Number(sleep?.hours) || 0;

    const sleepQuality =
      Number(sleep?.quality) || 0;

    const sleepCompletion =
      targetSleep > 0
        ? sleepHours / targetSleep
        : 0;

    // ------------------------------------------------
    // BMI
    // ------------------------------------------------

    const bmiValue =
      Number(bmi?.bmi) || 0;

    // ------------------------------------------------
    // CALORIE FEATURES
    // ------------------------------------------------

    const calorieRatio =
      targetCalories > 0
        ? nutritionCalories / targetCalories
        : 0;

    const calorieBalance =
      nutritionCalories -
      targetCalories;

    // ------------------------------------------------
    // CREATE ML INPUT
    // ------------------------------------------------

    const mlInput = {

      age,
      height,
      weight,

      targetCalories,
      targetWater,
      targetSleep,

      steps: currentSteps,
      stepGoal,
      stepCompletion,

      workoutCount,
      workoutDuration,
      caloriesBurned,

      nutritionCalories,
      protein,
      carbs,
      fats,

      water,
      waterCompletion,

      sleepHours,
      sleepQuality,
      sleepCompletion,

      bmi: bmiValue,

      calorieRatio,
      calorieBalance,
    };

    // ------------------------------------------------
    // ML PREDICTION
    // ------------------------------------------------

    const prediction =
      predictActivity(mlInput);

    // ------------------------------------------------
    // RESPONSE
    // ------------------------------------------------

    return res.status(200).json({

      success: true,

      predictionDate: today,

      prediction,

      featuresUsed: mlInput,

    });

  } catch (error) {

    console.error(
      "Activity prediction error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Failed to generate activity prediction",

      error: error.message,

    });
  }
};

// --------------------------------------------------
// EXPORT
// --------------------------------------------------

module.exports = {
  getActivityPrediction,
};