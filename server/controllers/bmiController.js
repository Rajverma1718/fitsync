const BMI = require("../models/BMI")


// ============================================================
// ADD BMI
// ============================================================

const addBMI = async (req, res) => {

  try {

    const {
      height,
      weight
    } = req.body

    const heightNumber =
      Number(height)

    const weightNumber =
      Number(weight)


    if (
      !heightNumber ||
      !weightNumber ||
      heightNumber <= 0 ||
      weightNumber <= 0
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Valid height and weight are required"

      })

    }


    // ========================================================
    // BMI FORMULA
    // ========================================================

    const bmiValue =

      (
        weightNumber /
        (
          (heightNumber / 100) *
          (heightNumber / 100)
        )
      ).toFixed(1)


    let category = ""


    if (bmiValue < 18.5) {

      category = "Underweight"

    }

    else if (bmiValue < 25) {

      category = "Normal"

    }

    else if (bmiValue < 30) {

      category = "Overweight"

    }

    else {

      category = "Obese"

    }


    const bmi = await BMI.create({

      user: req.user,

      height: heightNumber,

      weight: weightNumber,

      bmi: Number(bmiValue),

      category

    })


    res.status(201).json({

      success: true,

      bmi

    })

  }

  catch (error) {

    console.log(
      "Add BMI Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


// ============================================================
// GET BMI
// ============================================================

const getBMI = async (req, res) => {

  try {

    const bmi = await BMI.find({

      user: req.user

    }).sort({

      createdAt: -1

    })


    res.status(200).json({

      success: true,

      count: bmi.length,

      bmi

    })

  }

  catch (error) {

    console.log(
      "Get BMI Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


// ============================================================
// DELETE BMI
// ============================================================

const deleteBMI = async (req, res) => {

  try {

    const bmi = await BMI.findOne({

      _id: req.params.id,

      user: req.user

    })


    if (!bmi) {

      return res.status(404).json({

        success: false,

        message: "BMI Record not found"

      })

    }


    await bmi.deleteOne()


    res.status(200).json({

      success: true,

      message: "BMI Record Deleted"

    })

  }

  catch (error) {

    console.log(
      "Delete BMI Error:",
      error
    )

    res.status(500).json({

      success: false,

      message: error.message

    })

  }

}


module.exports = {

  addBMI,

  getBMI,

  deleteBMI

}