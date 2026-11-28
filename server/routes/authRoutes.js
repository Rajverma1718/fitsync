const express = require("express")

const {
  registerUser,
  loginUser
} = require("../controllers/authController")

const User = require("../models/User")

const protect =
  require("../middleware/authMiddleware")

const router =
  express.Router()


// =========================
// REGISTER
// =========================
router.post(
  "/register",
  registerUser
)


// =========================
// LOGIN
// =========================
router.post(
  "/login",
  loginUser
)


// =========================
// GET PROFILE
// =========================
router.get(
  "/profile",
  protect,
  async (req, res) => {

    try {

      // req.user is already the authenticated
      // user's MongoDB ObjectId
      const user =
        await User.findById(
          req.user
        ).select("-password")

      if (!user) {

        return res.status(404).json({

          success: false,

          message:
            "User not found"
        })
      }

      res.status(200).json({

        success: true,

        user
      })

    }

    catch (error) {

      console.log(
        "Profile Fetch Error:",
        error
      )

      res.status(500).json({

        success: false,

        message:
          error.message
      })
    }
  }
)


// =========================
// UPDATE PROFILE
// =========================
router.put(
  "/profile",
  protect,
  async (req, res) => {

    try {

      // IMPORTANT:
      // Always use authenticated user ID.
      // Never accept a user ID from frontend.
      const user =
        await User.findById(
          req.user
        )

      if (!user) {

        return res.status(404).json({

          success: false,

          message:
            "User not found"
        })
      }


      // =========================
      // UPDATE PROFILE FIELDS
      // =========================

      user.name =
        req.body.name ??
        user.name

      user.age =
        req.body.age ??
        user.age

      user.gender =
        req.body.gender ??
        user.gender

      user.height =
        req.body.height ??
        user.height

      user.weight =
        req.body.weight ??
        user.weight

      user.goal =
        req.body.goal ??
        user.goal

      user.targetCalories =
        req.body.targetCalories ??
        user.targetCalories

      user.targetWater =
        req.body.targetWater ??
        user.targetWater

      user.targetSleep =
        req.body.targetSleep ??
        user.targetSleep

      user.profileImage =
        req.body.profileImage ??
        user.profileImage


      // =========================
      // SAVE USER
      // =========================

      await user.save()


      // =========================
      // RESPONSE
      // =========================

      res.status(200).json({

        success: true,

        message:
          "Profile Updated Successfully",

        user
      })

    }

    catch (error) {

      console.log(
        "Profile Update Error:",
        error
      )

      res.status(500).json({

        success: false,

        message:
          error.message
      })
    }
  }
)


// =========================
// PROTECTED TEST
// =========================
router.get(
  "/protected",
  protect,
  (req, res) => {

    res.status(200).json({

      success: true,

      message:
        "Protected Access Granted 🚀",

      userId:
        req.user
    })
  }
)


module.exports =
  router