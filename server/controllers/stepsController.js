const Steps = require("../models/Steps")


// ============================================================
// ADD / UPDATE TODAY'S STEPS
// ============================================================

const addSteps = async (req, res) => {

  try {

    const {
      steps,
      goal,
      date
    } = req.body


    // ========================================================
    // VALIDATION
    // ========================================================

    if (
      steps === undefined ||
      steps === null ||
      Number.isNaN(
        Number(steps)
      ) ||
      Number(steps) < 0
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Please provide a valid step count."

      })
    }


    const stepCount =
      Number(steps)


    const stepGoal =
      goal !== undefined &&
      goal !== null &&
      !Number.isNaN(
        Number(goal)
      ) &&
      Number(goal) > 0

        ? Number(goal)

        : 8000


    // ========================================================
    // DATE
    // ========================================================

    const recordDate =
      date
        ? new Date(date)
        : new Date()


    if (
      Number.isNaN(
        recordDate.getTime()
      )
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Please provide a valid date."

      })
    }


    // ========================================================
    // FIND EXISTING RECORD FOR USER
    // ========================================================
    // We use the beginning and end of the selected day so that
    // one user does not accidentally create multiple daily
    // records for the same date.
    // ========================================================

    const startOfDay =
      new Date(
        recordDate
      )

    startOfDay.setHours(
      0,
      0,
      0,
      0
    )


    const endOfDay =
      new Date(
        recordDate
      )

    endOfDay.setHours(
      23,
      59,
      59,
      999
    )


    const existingRecord =
      await Steps.findOne({

        user:
          req.user,

        date: {
          $gte:
            startOfDay,

          $lte:
            endOfDay
        }

      })


    // ========================================================
    // UPDATE EXISTING DAILY RECORD
    // ========================================================

    if (existingRecord) {

      existingRecord.steps =
        stepCount

      existingRecord.goal =
        stepGoal

      await existingRecord.save()


      return res.status(200).json({

        success: true,

        message:
          "Steps updated successfully.",

        steps:
          existingRecord

      })
    }


    // ========================================================
    // CREATE NEW DAILY RECORD
    // ========================================================

    const newSteps =
      await Steps.create({

        user:
          req.user,

        steps:
          stepCount,

        goal:
          stepGoal,

        date:
          startOfDay

      })


    // ========================================================
    // RESPONSE
    // ========================================================

    return res.status(201).json({

      success: true,

      message:
        "Steps saved successfully.",

      steps:
        newSteps

    })

  }


  // ==========================================================
  // ERROR HANDLING
  // ==========================================================

  catch (error) {

    console.error(
      "Add Steps Error:",
      error
    )


    return res.status(500).json({

      success: false,

      message:
        "Failed to save steps.",

      error:
        error.message

    })
  }
}


// ============================================================
// GET ALL STEPS
// ============================================================

const getSteps = async (req, res) => {

  try {

    const steps =
      await Steps.find({

        user:
          req.user

      }).sort({

        date:
          -1

      })


    return res.status(200).json({

      success: true,

      count:
        steps.length,

      steps

    })

  }


  catch (error) {

    console.error(
      "Get Steps Error:",
      error
    )


    return res.status(500).json({

      success: false,

      message:
        "Failed to fetch steps.",

      error:
        error.message

    })
  }
}


// ============================================================
// GET TODAY'S STEPS
// ============================================================

const getTodaySteps = async (
  req,
  res
) => {

  try {

    const today =
      new Date()


    const startOfDay =
      new Date(
        today
      )

    startOfDay.setHours(
      0,
      0,
      0,
      0
    )


    const endOfDay =
      new Date(
        today
      )

    endOfDay.setHours(
      23,
      59,
      59,
      999
    )


    const steps =
      await Steps.findOne({

        user:
          req.user,

        date: {
          $gte:
            startOfDay,

          $lte:
            endOfDay
        }

      })


    return res.status(200).json({

      success: true,

      steps:
        steps || null

    })

  }


  catch (error) {

    console.error(
      "Get Today Steps Error:",
      error
    )


    return res.status(500).json({

      success: false,

      message:
        "Failed to fetch today's steps.",

      error:
        error.message

    })
  }
}


// ============================================================
// UPDATE STEPS BY ID
// ============================================================

const updateSteps = async (
  req,
  res
) => {

  try {

    const {
      id
    } = req.params


    const {
      steps,
      goal
    } = req.body


    // ========================================================
    // VALIDATION
    // ========================================================

    if (
      steps === undefined ||
      steps === null ||
      Number.isNaN(
        Number(steps)
      ) ||
      Number(steps) < 0
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Please provide a valid step count."

      })
    }


    const updateData = {

      steps:
        Number(steps)

    }


    if (
      goal !== undefined &&
      goal !== null &&
      !Number.isNaN(
        Number(goal)
      ) &&
      Number(goal) > 0
    ) {

      updateData.goal =
        Number(goal)
    }


    // ========================================================
    // USER-SCOPED UPDATE
    // ========================================================

    const updatedSteps =
      await Steps.findOneAndUpdate(

        {
          _id:
            id,

          user:
            req.user
        },

        updateData,

        {
          new: true,

          runValidators: true
        }

      )


    // ========================================================
    // NOT FOUND
    // ========================================================

    if (
      !updatedSteps
    ) {

      return res.status(404).json({

        success: false,

        message:
          "Step record not found."

      })
    }


    // ========================================================
    // RESPONSE
    // ========================================================

    return res.status(200).json({

      success: true,

      message:
        "Steps updated successfully.",

      steps:
        updatedSteps

    })

  }


  catch (error) {

    console.error(
      "Update Steps Error:",
      error
    )


    return res.status(500).json({

      success: false,

      message:
        "Failed to update steps.",

      error:
        error.message

    })
  }
}


// ============================================================
// DELETE STEPS
// ============================================================

const deleteSteps = async (
  req,
  res
) => {

  try {

    const {
      id
    } = req.params


    // ========================================================
    // USER-SCOPED DELETE
    // ========================================================

    const deletedSteps =
      await Steps.findOneAndDelete({

        _id:
          id,

        user:
          req.user

      })


    // ========================================================
    // NOT FOUND
    // ========================================================

    if (
      !deletedSteps
    ) {

      return res.status(404).json({

        success: false,

        message:
          "Step record not found."

      })
    }


    // ========================================================
    // RESPONSE
    // ========================================================

    return res.status(200).json({

      success: true,

      message:
        "Steps deleted successfully."

    })

  }


  catch (error) {

    console.error(
      "Delete Steps Error:",
      error
    )


    return res.status(500).json({

      success: false,

      message:
        "Failed to delete steps.",

      error:
        error.message

    })
  }
}


// ============================================================
// EXPORTS
// ============================================================

module.exports = {

  addSteps,

  getSteps,

  getTodaySteps,

  updateSteps,

  deleteSteps

}