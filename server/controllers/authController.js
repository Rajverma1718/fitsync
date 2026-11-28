const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

// =========================
// GENERATE TOKEN
// =========================
const generateToken = (id) => {

  return jwt.sign(

    { id },

    process.env.JWT_SECRET,

    {
      expiresIn: "7d"
    }
  )
}

// =========================
// REGISTER USER
// =========================
const registerUser = async (
  req,
  res
) => {

  try {

    const {
      name,
      email,
      password
    } = req.body

    // =========================
    // VALIDATION
    // =========================
    if (
      !name ||
      !email ||
      !password
    ) {

      return res.status(400).json({

        message:
          "All fields are required"
      })
    }

    // =========================
    // CHECK USER
    // =========================
    const userExists =
      await User.findOne({
        email
      })

    if (userExists) {

      return res.status(400).json({

        message:
          "User already exists"
      })
    }

    // =========================
    // HASH PASSWORD
    // =========================
    const salt =
      await bcrypt.genSalt(10)

    const hashedPassword =
      await bcrypt.hash(
        password,
        salt
      )

    // =========================
    // CREATE USER
    // =========================
    const user =
      await User.create({

        name,

        email,

        password:
          hashedPassword,

        lastLogin:
          new Date()
      })

    // =========================
    // TOKEN
    // =========================
    const token =
      generateToken(
        user._id
      )

    // =========================
    // RESPONSE
    // =========================
    res.status(201).json({

      success: true,

      message:
        "User Registered Successfully",

      token,

      user: {

        _id:
          user._id,

        name:
          user.name,

        email:
          user.email,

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

        profileImage:
          user.profileImage,

        targetCalories:
          user.targetCalories,

        targetWater:
          user.targetWater,

        targetSleep:
          user.targetSleep,

        totalCalories:
          user.totalCalories,

        totalWater:
          user.totalWater,

        totalWorkouts:
          user.totalWorkouts,

        streak:
          user.streak,

        fitnessScore:
          user.fitnessScore
      }
    })

  }

  catch (error) {

    console.log(
      "Register Error:",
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
// LOGIN USER
// =========================
const loginUser = async (
  req,
  res
) => {

  try {

    const {
      email,
      password
    } = req.body

    // =========================
    // VALIDATION
    // =========================
    if (
      !email ||
      !password
    ) {

      return res.status(400).json({

        message:
          "Email and password required"
      })
    }

    // =========================
    // FIND USER
    // =========================
    const user =
      await User.findOne({
        email
      })

    if (!user) {

      return res.status(400).json({

        message:
          "User not found"
      })
    }

    // =========================
    // CHECK PASSWORD
    // =========================
    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      )

    if (!isMatch) {

      return res.status(400).json({

        message:
          "Invalid credentials"
      })
    }

    // =========================
    // UPDATE LAST LOGIN
    // =========================
    user.lastLogin =
      new Date()

    await user.save()

    // =========================
    // TOKEN
    // =========================
    const token =
      generateToken(
        user._id
      )

    // =========================
    // RESPONSE
    // =========================
    res.status(200).json({

      success: true,

      message:
        "Login Successful",

      token,

      user: {

        _id:
          user._id,

        name:
          user.name,

        email:
          user.email,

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

        profileImage:
          user.profileImage,

        targetCalories:
          user.targetCalories,

        targetWater:
          user.targetWater,

        targetSleep:
          user.targetSleep,

        totalCalories:
          user.totalCalories,

        totalWater:
          user.totalWater,

        totalWorkouts:
          user.totalWorkouts,

        streak:
          user.streak,

        fitnessScore:
          user.fitnessScore
      }
    })

  }

  catch (error) {

    console.log(
      "Login Error:",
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

  registerUser,

  loginUser
}