const Sleep = require("../models/Sleep")


// ============================================================
// ADD SLEEP
// ============================================================

const addSleep = async (req, res) => {

  try {

    const {
      hours,
      quality
    } = req.body

    const sleep = await Sleep.create({

      user: req.user,

      hours: Number(hours),

      quality

    })

    res.status(201).json({

      success: true,

      sleep

    })

  }

  catch (error) {

    console.log(
      "Add Sleep Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


// ============================================================
// GET SLEEP
// ============================================================

const getSleep = async (req, res) => {

  try {

    const sleep = await Sleep.find({

      user: req.user

    }).sort({

      createdAt: -1

    })

    res.status(200).json({

      success: true,

      count: sleep.length,

      sleep

    })

  }

  catch (error) {

    console.log(
      "Get Sleep Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


// ============================================================
// DELETE SLEEP
// ============================================================

const deleteSleep = async (req, res) => {

  try {

    const sleep = await Sleep.findOne({

      _id: req.params.id,

      user: req.user

    })

    if (!sleep) {

      return res.status(404).json({

        success: false,

        message: "Sleep log not found"

      })

    }

    await sleep.deleteOne()

    res.status(200).json({

      success: true,

      message: "Sleep Log Deleted"

    })

  }

  catch (error) {

    console.log(
      "Delete Sleep Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


// ============================================================
// UPDATE SLEEP
// ============================================================

const updateSleep = async (req, res) => {

  try {

    const sleep = await Sleep.findOne({

      _id: req.params.id,

      user: req.user

    })

    if (!sleep) {

      return res.status(404).json({

        success: false,

        message: "Sleep log not found"

      })

    }

    sleep.hours =
      req.body.hours ?? sleep.hours

    sleep.quality =
      req.body.quality ?? sleep.quality

    const updatedSleep =
      await sleep.save()

    res.status(200).json({

      success: true,

      message: "Sleep Updated Successfully",

      sleep: updatedSleep

    })

  }

  catch (error) {

    console.log(
      "Update Sleep Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


module.exports = {

  addSleep,

  getSleep,

  deleteSleep,

  updateSleep

}