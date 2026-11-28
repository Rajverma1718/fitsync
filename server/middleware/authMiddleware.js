const jwt = require("jsonwebtoken")

const User =
  require("../models/User")

// =========================
// PROTECT ROUTE
// =========================
const protect = async (
  req,
  res,
  next
) => {

  try {

    let token

    // =========================
    // GET TOKEN
    // =========================
    if (

      req.headers.authorization &&

      req.headers.authorization.startsWith(
        "Bearer"
      )

    ) {

      token =
        req.headers.authorization.split(
          " "
        )[1]
    }

    // =========================
    // NO TOKEN
    // =========================
    if (!token) {

      return res.status(401).json({

        success: false,

        message:
          "No token provided"
      })
    }

    // =========================
    // VERIFY TOKEN
    // =========================
    const decoded =
      jwt.verify(

        token,

        process.env.JWT_SECRET
      )

    // =========================
    // FIND USER
    // =========================
    const user =
      await User.findById(
        decoded.id
      ).select("-password")

    // =========================
    // USER NOT FOUND
    // =========================
    if (!user) {

      return res.status(401).json({

        success: false,

        message:
          "User not found"
      })
    }

    // =========================
    // ATTACH USER ID ONLY
    // =========================
    req.user =
      user._id

    next()

  }

  catch (error) {

    console.log(
      "Auth Middleware Error:",
      error
    )

    return res.status(401).json({

      success: false,

      message:
        "Not authorized, invalid token"
    })
  }
}

module.exports =
  protect