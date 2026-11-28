import {
  Suspense,
  lazy,
  useEffect
} from "react"

import {
  Routes,
  Route,
  useLocation
} from "react-router-dom"

import ProtectedRoute from "./components/ProtectedRoute"
import Navbar from "./components/Navbar"


// ============================================================
// CORE PAGES
// ============================================================

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"


// ============================================================
// LAZY LOADING
// ============================================================

const Dashboard =
  lazy(() =>
    import("./pages/Dashboard")
  )


const Workouts =
  lazy(() =>
    import("./pages/Workouts")
  )


const Nutrition =
  lazy(() =>
    import("./pages/Nutrition")
  )


const Sleep =
  lazy(() =>
    import("./pages/Sleep")
  )


const Analytics =
  lazy(() =>
    import("./pages/Analytics")
  )


const AICoachPage =
  lazy(() =>
    import("./pages/AICoachPage")
  )


const Trackers =
  lazy(() =>
    import("./pages/Trackers")
  )


const WaterTrackerPage =
  lazy(() =>
    import("./pages/WaterTrackerPage")
  )


const BMIPage =
  lazy(() =>
    import("./pages/BMIPage")
  )


const DailyProgress =
  lazy(() =>
    import("./pages/DailyProgress")
  )

const SmartDailyEntry =
  lazy(() =>
    import("./pages/SmartDailyEntry")
  )


const Profile =
  lazy(() =>
    import("./pages/Profile")
  )


// ============================================================
// DAILY NOTES
// ============================================================

const DailyNotesPage =
  lazy(() =>
    import("./pages/DailyNotesPage")
  )


// ============================================================
// DAILY STEPS
// ============================================================

const DailyStepsPage =
  lazy(() =>
    import("./pages/DailyStepsPage")
  )


// ============================================================
// PERSONAL RECOMMENDATIONS
// ============================================================

const Recommendation =
  lazy(() =>
    import("./pages/Recommendation")
  )


const Reports =
  lazy(() =>
    import("./pages/Reports")
  )


const Achievements =
  lazy(() =>
    import("./pages/Achievements")
  )


const Notifications =
  lazy(() =>
    import("./pages/Notifications")
  )


const Reminders =
  lazy(() =>
    import("./pages/Reminders")
  )


const Settings =
  lazy(() =>
    import("./pages/Settings")
  )


// ============================================================
// LOADING SCREEN
// ============================================================

function LoadingScreen() {

  return (

    <div
      className="
        min-h-screen
        bg-black
        flex
        flex-col
        items-center
        justify-center
        text-white
      "
    >

      <div
        className="
          w-24
          h-24
          border-4
          border-green-500
          border-t-transparent
          rounded-full
          animate-spin
          mb-8
        "
      ></div>


      <h1
        className="
          text-4xl
          font-bold
          text-green-400
          mb-4
        "
      >
        FitSync
      </h1>


      <p
        className="
          text-zinc-400
          text-xl
        "
      >
        Loading AI Fitness Experience...
      </p>

    </div>

  )

}


// ============================================================
// 404 PAGE
// ============================================================

function NotFound() {

  return (

    <div
      className="
        min-h-screen
        bg-black
        text-white
        flex
        flex-col
        items-center
        justify-center
        px-6
        text-center
      "
    >

      <h1
        className="
          text-9xl
          font-black
          text-green-400
          mb-6
        "
      >
        404
      </h1>


      <h2
        className="
          text-5xl
          font-bold
          mb-6
        "
      >
        Page Not Found
      </h2>


      <p
        className="
          text-zinc-400
          text-2xl
          max-w-2xl
        "
      >
        The page you are looking for
        does not exist or has been moved.
      </p>


      <a
        href="/"
        className="
          mt-10
          bg-green-500
          hover:bg-green-600
          px-10
          py-5
          rounded-2xl
          text-2xl
          font-bold
          transition
        "
      >
        Back To Home
      </a>

    </div>

  )

}


// ============================================================
// SCROLL RESTORE
// ============================================================

function ScrollToTop() {

  const location =
    useLocation()


  useEffect(() => {

    window.scrollTo(
      0,
      0
    )

  }, [
    location.pathname
  ])


  return null

}


// ============================================================
// PROTECTED PAGE LAYOUT
// ============================================================
// Navbar is placed here so every logged-in page gets the same
// navigation bar automatically.
// ============================================================

function ProtectedLayout({
  children
}) {

  return (

    <div
      className="
        min-h-screen
        bg-black
        text-white
      "
    >

      {/* ======================================================
          GLOBAL NAVBAR
          ====================================================== */}

      <Navbar />


      {/* ======================================================
          PAGE CONTENT
          ====================================================== */}

      <main
        className="
          min-h-screen
          pt-0
        "
      >

        {children}

      </main>

    </div>

  )

}


// ============================================================
// PROTECTED ROUTE WRAPPER
// ============================================================

function ProtectedPage({
  children
}) {

  return (

    <ProtectedRoute>

      <ProtectedLayout>

        {children}

      </ProtectedLayout>

    </ProtectedRoute>

  )

}


// ============================================================
// APP
// ============================================================

function App() {


  // ==========================================================
  // APP INIT
  // ==========================================================

  useEffect(() => {

    // --------------------------------------------------------
    // FIRST LOAD STORAGE
    // --------------------------------------------------------

    if (
      !localStorage.getItem(
        "dailyFitnessData"
      )
    ) {

      localStorage.setItem(
        "dailyFitnessData",
        JSON.stringify([])
      )

    }


    // --------------------------------------------------------
    // APP STATUS
    // --------------------------------------------------------

    console.log(
      "FitSync Loaded Successfully 🚀"
    )

  }, [])


  // ==========================================================
  // RENDER
  // ==========================================================

  return (

    <div
      className="
        bg-black
        min-h-screen
      "
    >

      {/* ====================================================
          SCROLL RESTORE
          ==================================================== */}

      <ScrollToTop />


      {/* ====================================================
          APP ROUTES
          ==================================================== */}

      <Suspense
        fallback={
          <LoadingScreen />
        }
      >

        <Routes>


          {/* ==================================================
              HOME
              ================================================== */}

          <Route
            path="/"
            element={
              <Home />
            }
          />


          {/* ==================================================
              LOGIN
              ================================================== */}

          <Route
            path="/login"
            element={
              <Login />
            }
          />


          {/* ==================================================
              REGISTER
              ================================================== */}

          <Route
            path="/register"
            element={
              <Register />
            }
          />


          {/* ==================================================
              DASHBOARD
              ================================================== */}

          <Route
            path="/dashboard"
            element={

              <ProtectedPage>

                <Dashboard />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              TRACKERS
              ================================================== */}

          <Route
            path="/trackers"
            element={

              <ProtectedPage>

                <Trackers />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              WORKOUTS
              ================================================== */}

          <Route
            path="/workouts"
            element={

              <ProtectedPage>

                <Workouts />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              NUTRITION
              ================================================== */}

          <Route
            path="/nutrition"
            element={

              <ProtectedPage>

                <Nutrition />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              WATER TRACKER
              ================================================== */}

          <Route
            path="/water-tracker"
            element={

              <ProtectedPage>

                <WaterTrackerPage />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              BMI
              ================================================== */}

          <Route
            path="/bmi-calculator"
            element={

              <ProtectedPage>

                <BMIPage />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              DAILY PROGRESS
              ================================================== */}

          <Route
            path="/daily-progress"
            element={

              <ProtectedPage>

                <DailyProgress />

              </ProtectedPage>

            }
          />

          <Route
            path="/daily-entry"
            element={
              <ProtectedPage>
                <SmartDailyEntry />
              </ProtectedPage>
            }
          />


          {/* ==================================================
              SLEEP
              ================================================== */}

          <Route
            path="/sleep"
            element={

              <ProtectedPage>

                <Sleep />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              ANALYTICS
              ================================================== */}

          <Route
            path="/analytics"
            element={

              <ProtectedPage>

                <Analytics />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              AI COACH
              ================================================== */}

          <Route
            path="/ai-coach"
            element={

              <ProtectedPage>

                <AICoachPage />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              PROFILE
              ================================================== */}

          <Route
            path="/profile"
            element={

              <ProtectedPage>

                <Profile />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              DAILY NOTES
              ================================================== */}

          <Route
            path="/daily-notes"
            element={

              <ProtectedPage>

                <DailyNotesPage />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              DAILY STEPS
              ================================================== */}

          <Route
            path="/daily-steps"
            element={

              <ProtectedPage>

                <DailyStepsPage />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              DAILY STEPS ALIAS
              ================================================== */}

          <Route
            path="/steps"
            element={

              <ProtectedPage>

                <DailyStepsPage />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              PERSONAL RECOMMENDATIONS
              ================================================== */}

          <Route
            path="/recommendations"
            element={

              <ProtectedPage>

                <Recommendation />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              OLD RECOMMENDATION URL
              ================================================== */}

          <Route
            path="/recommendation-test"
            element={

              <ProtectedPage>

                <Recommendation />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              REPORTS
              ================================================== */}

          <Route
            path="/reports"
            element={

              <ProtectedPage>

                <Reports />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              ACHIEVEMENTS
              ================================================== */}

          <Route
            path="/achievements"
            element={

              <ProtectedPage>

                <Achievements />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              NOTIFICATIONS
              ================================================== */}

          <Route
            path="/notifications"
            element={

              <ProtectedPage>

                <Notifications />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              REMINDERS
              ================================================== */}

          <Route
            path="/reminders"
            element={

              <ProtectedPage>

                <Reminders />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              SETTINGS
              ================================================== */}

          <Route
            path="/settings"
            element={

              <ProtectedPage>

                <Settings />

              </ProtectedPage>

            }
          />


          {/* ==================================================
              404
              ================================================== */}

          <Route
            path="*"
            element={
              <NotFound />
            }
          />


        </Routes>

      </Suspense>

    </div>

  )

}


// ============================================================
// EXPORT
// ============================================================

export default App
