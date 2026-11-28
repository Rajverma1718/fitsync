const Nutrition =
  require("../models/Nutrition")

// =========================
// ADD NUTRITION
// =========================
const addNutrition = async (
  req,
  res
) => {

  try {

    console.log(
      "BODY:",
      req.body
    )

    console.log(
      "USER:",
      req.user
    )

    const {

      mealName,

      calories,

      protein,

      carbs,

      fats,

      category

    } = req.body

    // =========================
    // VALIDATION
    // =========================
    if (

      !mealName ||

      !calories ||

      !protein ||

      !carbs ||

      !fats

    ) {

      return res.status(400).json({

        success: false,

        message:
          "All fields required"
      })
    }

    // =========================
    // CREATE NUTRITION
    // =========================
    const nutrition =
      await Nutrition.create({

        user:
          req.user.toString(),

        mealName,

        calories:
          Number(calories),

        protein:
          Number(protein),

        carbs:
          Number(carbs),

        fats:
          Number(fats),

        category:
          category ||
          "Lunch"
      })

    res.status(201).json({

      success: true,

      message:
        "Nutrition Added Successfully",

      nutrition
    })
  }

  catch (error) {

    console.log(
      "Add Nutrition Error:",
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
// GET NUTRITION
// =========================
const getNutrition = async (
  req,
  res
) => {

  try {

    const nutrition =
      await Nutrition.find({

        user:
          req.user.toString()

      }).sort({

        createdAt: -1
      })

    res.status(200).json({

      success: true,

      count:
        nutrition.length,

      nutrition
    })
  }

  catch (error) {

    console.log(
      "Get Nutrition Error:",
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
// DELETE NUTRITION
// =========================
const deleteNutrition = async (
  req,
  res
) => {

  try {

    const nutrition =
      await Nutrition.findOne({

        _id:
          req.params.id,

        user:
          req.user.toString()
      })

    if (!nutrition) {

      return res.status(404).json({

        success: false,

        message:
          "Nutrition not found"
      })
    }

    await nutrition.deleteOne()

    res.status(200).json({

      success: true,

      message:
        "Nutrition Deleted Successfully"
    })
  }

  catch (error) {

    console.log(
      "Delete Nutrition Error:",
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
// UPDATE NUTRITION
// =========================
const updateNutrition = async (
  req,
  res
) => {

  try {

    const nutrition =
      await Nutrition.findOne({

        _id:
          req.params.id,

        user:
          req.user.toString()
      })

    if (!nutrition) {

      return res.status(404).json({

        success: false,

        message:
          "Nutrition not found"
      })
    }

    nutrition.mealName =

      req.body.mealName ??

      nutrition.mealName

    nutrition.calories =

      req.body.calories ??

      nutrition.calories

    nutrition.protein =

      req.body.protein ??

      nutrition.protein

    nutrition.carbs =

      req.body.carbs ??

      nutrition.carbs

    nutrition.fats =

      req.body.fats ??

      nutrition.fats

    nutrition.category =

      req.body.category ??

      nutrition.category

    const updatedNutrition =
      await nutrition.save()

    res.status(200).json({

      success: true,

      message:
        "Nutrition Updated Successfully",

      nutrition:
        updatedNutrition
    })
  }

  catch (error) {

    console.log(
      "Update Nutrition Error:",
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

  addNutrition,

  getNutrition,

  deleteNutrition,

  updateNutrition
}