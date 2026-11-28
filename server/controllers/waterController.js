const Water = require("../models/Water")


// ============================================================
// ADD WATER
// ============================================================

const addWater = async (req, res) => {

  try {

    const {
      amount
    } = req.body


    const water = await Water.create({

      user: req.user,

      amount: Number(amount)

    })


    res.status(201).json({

      success: true,

      water

    })

  }

  catch (error) {

    console.log(
      "Add Water Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


// ============================================================
// GET WATER
// ============================================================

const getWater = async (req, res) => {

  try {

    const water = await Water.find({

      user: req.user

    }).sort({

      createdAt: -1

    })


    res.status(200).json({

      success: true,

      count: water.length,

      water

    })

  }

  catch (error) {

    console.log(
      "Get Water Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


// ============================================================
// DELETE WATER
// ============================================================

const deleteWater = async (req, res) => {

  try {

    const water = await Water.findOne({

      _id: req.params.id,

      user: req.user

    })


    if (!water) {

      return res.status(404).json({

        success: false,

        message: "Water log not found"

      })

    }


    await water.deleteOne()


    res.status(200).json({

      success: true,

      message: "Water Log Deleted"

    })

  }

  catch (error) {

    console.log(
      "Delete Water Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


// ============================================================
// UPDATE WATER
// ============================================================

const updateWater = async (req, res) => {

  try {

    const water = await Water.findOne({

      _id: req.params.id,

      user: req.user

    })


    if (!water) {

      return res.status(404).json({

        success: false,

        message: "Water log not found"

      })

    }


    water.amount =

      req.body.amount ??
      water.amount


    const updatedWater =
      await water.save()


    res.status(200).json({

      success: true,

      message: "Water Updated Successfully",

      water: updatedWater

    })

  }

  catch (error) {

    console.log(
      "Update Water Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


module.exports = {

  addWater,

  getWater,

  deleteWater,

  updateWater

}