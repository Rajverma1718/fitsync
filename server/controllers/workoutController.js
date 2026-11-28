const Workout =
  require("../models/Workout")

const User =
  require("../models/User")

// =========================
// ADD WORKOUT
// =========================
const addWorkout = async (
  req,
  res
) => {

  try {

    const {

      workoutName,

      duration,

      caloriesBurned,

      category,

      intensity

    } = req.body

    // =========================
    // VALIDATION
    // =========================
    if (!workoutName) {

      return res.status(400).json({

        success: false,

        message:
          "Workout name required"
      })
    }

    // =========================
    // CREATE WORKOUT
    // =========================
    const workout =
      await Workout.create({

        user:
          req.user.toString(),

        workoutName,

        duration:
          Number(duration || 0),

        caloriesBurned:
          Number(
            caloriesBurned || 0
          ),

        category:
          category ||
          "Strength",

        intensity:
          intensity ||
          "Medium"
      })

    // =========================
    // UPDATE USER STATS
    // =========================
    await User.findByIdAndUpdate(

      req.user.toString(),

      {

        $inc: {

          totalWorkouts: 1,

          totalCalories:
            Number(
              caloriesBurned || 0
            )
        }
      }
    )

    res.status(201).json({

      success: true,

      message:
        "Workout Added Successfully",

      workout
    })

  }

  catch (error) {

    console.log(
      "Add Workout Error:",
      error
    )

    res.status(500).json({

      success: false,

      message:
        error.message
    })
  }
}

// =========================
// GET WORKOUTS
// =========================
const getWorkouts = async (
  req,
  res
) => {

  try {

    // =========================
    // USER SPECIFIC WORKOUTS
    // =========================
    const workouts =
      await Workout.find({

        user:
          req.user.toString()

      }).sort({

        createdAt: -1
      })

    res.status(200).json({

      success: true,

      count:
        workouts.length,

      workouts
    })

  }

  catch (error) {

    console.log(
      "Get Workout Error:",
      error
    )

    res.status(500).json({

      success: false,

      message:
        error.message
    })
  }
}

// =========================
// DELETE WORKOUT
// =========================
const deleteWorkout = async (
  req,
  res
) => {

  try {

    // =========================
    // FIND USER WORKOUT
    // =========================
    const workout =
      await Workout.findOne({

        _id:
          req.params.id,

        user:
          req.user.toString()
      })

    if (!workout) {

      return res.status(404).json({

        success: false,

        message:
          "Workout not found"
      })
    }

    // =========================
    // UPDATE USER STATS
    // =========================
    await User.findByIdAndUpdate(

      req.user.toString(),

      {

        $inc: {

          totalWorkouts: -1,

          totalCalories:
            -Number(
              workout.caloriesBurned || 0
            )
        }
      }
    )

    // =========================
    // DELETE WORKOUT
    // =========================
    await workout.deleteOne()

    res.status(200).json({

      success: true,

      message:
        "Workout Deleted Successfully"
    })

  }

  catch (error) {

    console.log(
      "Delete Workout Error:",
      error
    )

    res.status(500).json({

      success: false,

      message:
        error.message
    })
  }
}

// =========================
// UPDATE WORKOUT
// =========================
const updateWorkout = async (
  req,
  res
) => {

  try {

    // =========================
    // FIND USER WORKOUT
    // =========================
    const workout =
      await Workout.findOne({

        _id:
          req.params.id,

        user:
          req.user.toString()
      })

    if (!workout) {

      return res.status(404).json({

        success: false,

        message:
          "Workout not found"
      })
    }

    // =========================
    // UPDATE DATA
    // =========================
    workout.workoutName =

      req.body.workoutName ??

      workout.workoutName

    workout.duration =

      req.body.duration ??

      workout.duration

    workout.caloriesBurned =

      req.body.caloriesBurned ??

      workout.caloriesBurned

    workout.category =

      req.body.category ??

      workout.category

    workout.intensity =

      req.body.intensity ??

      workout.intensity

    const updatedWorkout =
      await workout.save()

    res.status(200).json({

      success: true,

      message:
        "Workout Updated Successfully",

      workout:
        updatedWorkout
    })

  }

  catch (error) {

    console.log(
      "Update Workout Error:",
      error
    )

    res.status(500).json({

      success: false,

      message:
        error.message
    })
  }
}

module.exports = {

  addWorkout,

  getWorkouts,

  deleteWorkout,

  updateWorkout
}