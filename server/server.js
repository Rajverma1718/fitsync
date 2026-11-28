const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB =
  require("./config/db");

// =========================
// ROUTES
// =========================

const authRoutes =
  require("./routes/authRoutes");

const workoutRoutes =
  require("./routes/workoutRoutes");

const nutritionRoutes =
  require("./routes/nutritionRoutes");

const waterRoutes =
  require("./routes/waterRoutes");

const sleepRoutes =
  require("./routes/sleepRoutes");

const bmiRoutes =
  require("./routes/bmiRoutes");

const aiRoutes =
  require("./routes/aiRoutes");

const noteRoutes =
  require("./routes/noteRoutes");

const stepsRoutes =
  require("./routes/stepsRoutes");

const dailyEntryRoutes =
  require("./routes/dailyEntryRoutes");

// =========================
// ML ROUTES
// =========================

const mlRoutes =
  require("./routes/mlRoutes");


// =========================
// CONNECT DATABASE
// =========================

connectDB();

const app = express();


// =========================
// CORS
// =========================

app.use(

  cors({

    origin: "*",

    credentials: true
  })
);


// =========================
// BODY PARSER
// =========================

app.use(
  express.json({
    limit: "10mb"
  })
);

app.use(
  express.urlencoded({
    extended: true
  })
);


// =========================
// API ROUTES
// =========================

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/workouts",
  workoutRoutes
);

app.use(
  "/api/nutrition",
  nutritionRoutes
);

app.use(
  "/api/water",
  waterRoutes
);

app.use(
  "/api/sleep",
  sleepRoutes
);

app.use(
  "/api/bmi",
  bmiRoutes
);

app.use(
  "/api/ai",
  aiRoutes
);

app.use(
  "/api/notes",
  noteRoutes
);

app.use(
  "/api/steps",
  stepsRoutes
);

app.use(
  "/api/daily-entry",
  dailyEntryRoutes
);

// =========================
// ML API ROUTES
// =========================

app.use(
  "/api/ml",
  mlRoutes
);


// =========================
// ROOT ROUTE
// =========================

app.get("/", (req, res) => {

  res.status(200).json({

    success: true,

    message:
      "FitSync Backend Running 🚀"
  });
});


// =========================
// 404 HANDLER
// =========================

app.use((req, res) => {

  res.status(404).json({

    success: false,

    message:
      "API Route Not Found"
  });
});


// =========================
// GLOBAL ERROR HANDLER
// =========================

app.use(

  (
    err,
    req,
    res,
    next
  ) => {

    console.log(
      "Server Error:",
      err
    );

    res.status(500).json({

      success: false,

      message:
        err.message ||
        "Internal Server Error"
    });
  }
);


// =========================
// PORT
// =========================

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(

    `🚀 Server running on port ${PORT}`
  );
});
