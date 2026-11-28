const mongoose = require("mongoose")
const fs = require("fs")
const path = require("path")
require("dotenv").config({
  path: path.join(__dirname, "../../.env")
})


// ============================================================
// MODELS
// ============================================================

const User = require("../../models/User")
const Steps = require("../../models/Steps")
const Workout = require("../../models/Workout")
const Nutrition = require("../../models/Nutrition")
const Sleep = require("../../models/Sleep")
const Water = require("../../models/Water")
const BMI = require("../../models/BMI")


// ============================================================
// CONNECT TO MONGODB
// ============================================================

const connectDatabase = async () => {

  try {

    await mongoose.connect(
      process.env.MONGO_URI
    )

    console.log("\n✅ MongoDB connected")

  }

  catch (error) {

    console.error(
      "\n❌ MongoDB connection failed:",
      error.message
    )

    process.exit(1)

  }

}


// ============================================================
// EXPORT RAW ML DATA
// ============================================================

const exportRawData = async () => {

  try {

    console.log(
      "\n🧠 Starting FitSync ML data extraction..."
    )


    // ========================================================
    // GET USERS
    // ========================================================

    const users =
      await User.find({})
        .select(
          "_id age gender height weight goal targetCalories targetWater targetSleep"
        )
        .lean()


    console.log(
      `👤 Users found: ${users.length}`
    )


    const dataset = []


    // ========================================================
    // PROCESS EACH USER
    // ========================================================

    for (const user of users) {

      console.log(
        `📊 Collecting data for user: ${user._id}`
      )


      // ======================================================
      // GET USER FITNESS DATA
      // ======================================================

      const [
        steps,
        workouts,
        nutrition,
        sleep,
        water,
        bmi
      ] = await Promise.all([

        Steps.find({
          user: user._id
        })
          .sort({ date: 1 })
          .lean(),

        Workout.find({
          user: user._id
        })
          .sort({ date: 1 })
          .lean(),

        Nutrition.find({
          user: user._id
        })
          .sort({ date: 1 })
          .lean(),

        Sleep.find({
          user: user._id
        })
          .sort({ date: 1 })
          .lean(),

        Water.find({
          user: user._id
        })
          .sort({ date: 1 })
          .lean(),

        BMI.find({
          user: user._id
        })
          .sort({ date: 1 })
          .lean()

      ])


      // ======================================================
      // CREATE USER DATA OBJECT
      // ======================================================

      dataset.push({

        userId:
          user._id.toString(),

        profile: {

          age:
            user.age,

          gender:
            user.gender,

          height:
            user.height,

          weight:
            user.weight,

          goal:
            user.goal,

          targetCalories:
            user.targetCalories,

          targetWater:
            user.targetWater,

          targetSleep:
            user.targetSleep

        },

        steps,

        workouts,

        nutrition,

        sleep,

        water,

        bmi

      })

    }


    // ========================================================
    // OUTPUT DIRECTORY
    // ========================================================

    const outputDirectory =
      path.join(__dirname)


    if (
      !fs.existsSync(outputDirectory)
    ) {

      fs.mkdirSync(
        outputDirectory,
        {
          recursive: true
        }
      )

    }


    // ========================================================
    // OUTPUT FILE
    // ========================================================

    const outputFile =
      path.join(
        outputDirectory,
        "raw-dataset.json"
      )


    // ========================================================
    // SAVE DATASET
    // ========================================================

    fs.writeFileSync(

      outputFile,

      JSON.stringify(
        dataset,
        null,
        2
      ),

      "utf-8"

    )


    // ========================================================
    // DATASET SUMMARY
    // ========================================================

    const totalSteps =
      dataset.reduce(
        (total, user) =>
          total + user.steps.length,
        0
      )


    const totalWorkouts =
      dataset.reduce(
        (total, user) =>
          total + user.workouts.length,
        0
      )


    const totalNutrition =
      dataset.reduce(
        (total, user) =>
          total + user.nutrition.length,
        0
      )


    const totalSleep =
      dataset.reduce(
        (total, user) =>
          total + user.sleep.length,
        0
      )


    const totalWater =
      dataset.reduce(
        (total, user) =>
          total + user.water.length,
        0
      )


    const totalBMI =
      dataset.reduce(
        (total, user) =>
          total + user.bmi.length,
        0
      )


    // ========================================================
    // DISPLAY SUMMARY
    // ========================================================

    console.log(
      "\n=========================================="
    )

    console.log(
      "🧠 FITSYNC ML RAW DATASET"
    )

    console.log(
      "=========================================="
    )

    console.log(
      `👤 Users       : ${users.length}`
    )

    console.log(
      `👣 Steps       : ${totalSteps}`
    )

    console.log(
      `🏋️ Workouts    : ${totalWorkouts}`
    )

    console.log(
      `🍎 Nutrition   : ${totalNutrition}`
    )

    console.log(
      `😴 Sleep       : ${totalSleep}`
    )

    console.log(
      `💧 Water       : ${totalWater}`
    )

    console.log(
      `⚖️ BMI         : ${totalBMI}`
    )

    console.log(
      "=========================================="
    )


    console.log(
      `\n✅ Raw dataset successfully created:`
    )

    console.log(
      outputFile
    )

    console.log(
      "\n🚀 Step 1 data extraction completed.\n"
    )

  }

  catch (error) {

    console.error(
      "\n❌ ML data extraction failed:"
    )

    console.error(
      error.message
    )

  }

  finally {

    await mongoose.connection.close()

    console.log(
      "🔌 MongoDB connection closed."
    )

  }

}


// ============================================================
// START
// ============================================================

const start =
  async () => {

    await connectDatabase()

    await exportRawData()

  }


start()