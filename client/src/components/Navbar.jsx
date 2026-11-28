import { useEffect, useRef, useState } from "react"

import {
  Link,
  useLocation,
  useNavigate
} from "react-router-dom"

import {
  Menu,
  X,
  Bell,
  Trophy,
  Settings,
  FileBarChart,
  User,
  Brain,
  LayoutDashboard,
  Home,
  ClipboardPenLine,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Sparkles,
  Activity
} from "lucide-react"


function Navbar() {

  const [menuOpen, setMenuOpen] =
    useState(false)

  const [profileOpen, setProfileOpen] =
    useState(false)

  const [notificationCount, setNotificationCount] =
    useState(0)

  const [userData, setUserData] =
    useState({
      name: "Guest",
      email: ""
    })

  // ============================================================
  // DESKTOP NAVIGATION SLIDER
  // ============================================================

  const navScrollRef = useRef(null)

  const [canScrollLeft, setCanScrollLeft] =
    useState(false)

  const [canScrollRight, setCanScrollRight] =
    useState(false)


  const location =
    useLocation()

  const navigate =
    useNavigate()


  // ============================================================
  // ACTIVE LINK
  // ============================================================

  const isActive = (path) => {
    return location.pathname === path
  }


  // ============================================================
  // LOAD USER DATA
  // ============================================================

  useEffect(() => {

    const loadUserData = () => {

      try {

        // ======================================================
        // NOTIFICATIONS
        // ======================================================

        const notifications =
          JSON.parse(
            localStorage.getItem(
              "notificationHistory"
            )
          ) || []


        setNotificationCount(
          notifications.length
        )


        // ======================================================
        // CURRENT USER
        // ======================================================

        const currentUser =
          JSON.parse(
            localStorage.getItem(
              "user"
            )
          )


        // ======================================================
        // VALID USER
        // ======================================================

        if (currentUser?.email) {

          const profile =
            JSON.parse(
              localStorage.getItem(
                `fitnessProfile_${currentUser.email}`
              )
            )


          setUserData({

            name:
              profile?.name ||
              currentUser?.name ||
              "Premium User",

            email:
              currentUser?.email || ""

          })

        }


        // ======================================================
        // GUEST USER
        // ======================================================

        else {

          setUserData({
            name: "Guest",
            email: ""
          })

        }

      }

      catch (error) {

        console.log(
          "Navbar User Load Error:",
          error
        )


        setUserData({
          name: "Guest",
          email: ""
        })

      }

    }


    // INITIAL LOAD
    loadUserData()


    // LIVE UPDATE
    window.addEventListener(
      "storage",
      loadUserData
    )


    return () => {

      window.removeEventListener(
        "storage",
        loadUserData
      )

    }

  }, [])


  // ============================================================
  // LOGOUT
  // ============================================================

  const handleLogout = () => {

    try {

      // ========================================================
      // REMOVE LOGIN SESSION
      // ========================================================

      localStorage.removeItem(
        "token"
      )

      localStorage.removeItem(
        "user"
      )

      localStorage.removeItem(
        "isLoggedIn"
      )


      // ========================================================
      // CLEAR SESSION STORAGE
      // ========================================================

      sessionStorage.clear()


      // ========================================================
      // RESET UI STATES
      // ========================================================

      setUserData({
        name: "Guest",
        email: ""
      })

      setProfileOpen(false)
      setMenuOpen(false)


      // ========================================================
      // STORAGE EVENT
      // ========================================================

      window.dispatchEvent(
        new Event("storage")
      )


      // ========================================================
      // NAVIGATE
      // ========================================================

      navigate("/login")


      // ========================================================
      // HARD REFRESH
      // ========================================================

      setTimeout(() => {

        window.location.href =
          "/login"

      }, 200)

    }

    catch (error) {

      console.log(
        "Logout Error:",
        error
      )


      // ========================================================
      // FORCE SAFE LOGOUT
      // ========================================================

      localStorage.clear()
      sessionStorage.clear()

      window.location.href =
        "/login"

    }

  }


  // ============================================================
  // NAV LINKS
  // ============================================================

  const navLinks = [

    {
      name: "Home",
      path: "/",

      icon:
        <Home
          size={18}
        />
    },


    {
      name: "Dashboard",
      path: "/dashboard",

      icon:
        <LayoutDashboard
          size={18}
        />
    },


    {
      name: "Trackers",
      path: "/trackers",

      icon:
        <Activity
          size={18}
        />
    },


    {
      name: "AI Coach",
      path: "/ai-coach",

      icon:
        <Brain
          size={18}
        />
    },


    {
      name: "Daily Notes",
      path: "/daily-notes",

      icon:
        <ClipboardPenLine
          size={18}
        />
    },

    {
      name: "Smart Entry",
      path: "/daily-entry",

      icon:
        <Sparkles
          size={18}
        />
    },


    {
      name: "Personal Recommendations",
      path: "/recommendations",

      icon:
        <Sparkles
          size={18}
        />
    },


    {
      name: "Reports",
      path: "/reports",

      icon:
        <FileBarChart
          size={18}
        />
    },


    {
      name: "Achievements",
      path: "/achievements",

      icon:
        <Trophy
          size={18}
        />
    },


    {
      name: "Profile",
      path: "/profile",

      icon:
        <User
          size={18}
        />
    },


    {
      name: "Settings",
      path: "/settings",

      icon:
        <Settings
          size={18}
        />
    }

  ]


  // ============================================================
  // MOBILE NAV
  // ============================================================

  const mobileBottomNav = [

    {
      path: "/dashboard",

      icon:
        <LayoutDashboard
          size={24}
        />
    },


    {
      path: "/trackers",

      icon:
        <Activity
          size={24}
        />
    },


    {
      path: "/ai-coach",

      icon:
        <Brain
          size={24}
        />
    },


    {
      path: "/daily-notes",

      icon:
        <ClipboardPenLine
          size={24}
        />
    },


    {
      path: "/profile",

      icon:
        <User
          size={24}
        />
    }

  ]


  // ============================================================
  // UPDATE NAVIGATION SCROLL BUTTONS
  // ============================================================

  const updateNavScrollButtons = () => {

    const container =
      navScrollRef.current

    if (!container) {
      return
    }


    const isAtStart =
      container.scrollLeft <= 5


    const isAtEnd =
      container.scrollLeft +
        container.clientWidth >=
      container.scrollWidth - 5


    setCanScrollLeft(
      !isAtStart
    )

    setCanScrollRight(
      !isAtEnd
    )

  }


  // ============================================================
  // SCROLL NAVIGATION LEFT
  // ============================================================

  const scrollNavLeft = () => {

    const container =
      navScrollRef.current

    if (!container) {
      return
    }


    container.scrollBy({
      left: -350,
      behavior: "smooth"
    })

  }


  // ============================================================
  // SCROLL NAVIGATION RIGHT
  // ============================================================

  const scrollNavRight = () => {

    const container =
      navScrollRef.current

    if (!container) {
      return
    }


    container.scrollBy({
      left: 350,
      behavior: "smooth"
    })

  }


  // ============================================================
  // NAVIGATION SCROLL SETUP
  // ============================================================

  useEffect(() => {

    const container =
      navScrollRef.current

    if (!container) {
      return
    }


    updateNavScrollButtons()


    container.addEventListener(
      "scroll",
      updateNavScrollButtons
    )


    window.addEventListener(
      "resize",
      updateNavScrollButtons
    )


    return () => {

      container.removeEventListener(
        "scroll",
        updateNavScrollButtons
      )

      window.removeEventListener(
        "resize",
        updateNavScrollButtons
      )

    }

  }, [])


  // ============================================================
  // AUTO CHECK AFTER LOCATION CHANGE
  // ============================================================

  useEffect(() => {

    setTimeout(() => {
      updateNavScrollButtons()
    }, 100)

  }, [location.pathname])


  // ============================================================
  // RETURN
  // ============================================================

  return (

    <>

      {/* ======================================================
          NAVBAR
          ====================================================== */}

      <nav
        className="
          fixed
          top-0
          left-0
          w-full
          z-50
          backdrop-blur-2xl
          bg-black/70
          border-b
          border-green-500/10
        "
      >

        <div
          className="
            max-w-[1800px]
            mx-auto
            px-4
            sm:px-6
            lg:px-8
            py-3
            flex
            items-center
            gap-4
            min-w-0
          "
        >

          {/* ==================================================
              LOGO
              ================================================== */}

          <Link
            to="/"
            className="
              flex
              items-center
              gap-3
              shrink-0
            "
          >

            <div
              className="
                bg-green-500/10
                p-3
                rounded-3xl
              "
            >

              <Brain
                size={32}
                className="text-green-400"
              />

            </div>


            <div>

              <h1
                className="
                  text-2xl
                  lg:text-3xl
                  font-black
                  text-green-400
                  whitespace-nowrap
                "
              >
                FitSync
              </h1>


              <p
                className="
                  text-zinc-500
                  text-xs
                  mt-1
                  whitespace-nowrap
                "
              >
                AI Fitness Platform
              </p>

            </div>

          </Link>


          {/* ==================================================
              DESKTOP NAVIGATION AREA
              ================================================== */}

          <div
            className="
              hidden
              xl:flex
              items-center
              flex-1
              min-w-0
              gap-2
            "
          >

            {/* ==================================================
                LEFT ARROW
                ================================================== */}

            <button
              type="button"
              onClick={scrollNavLeft}
              disabled={!canScrollLeft}
              aria-label="Scroll navigation left"
              className={`
                shrink-0
                w-10
                h-10
                rounded-xl
                flex
                items-center
                justify-center
                border
                transition-all
                duration-300

                ${
                  canScrollLeft

                    ? `
                      bg-zinc-900
                      border-zinc-800
                      text-green-400
                      hover:bg-zinc-800
                      hover:border-green-500/40
                    `

                    : `
                      bg-zinc-950
                      border-zinc-900
                      text-zinc-700
                      cursor-not-allowed
                    `
                }
              `}
            >

              <ChevronLeft
                size={20}
              />

            </button>


            {/* ==================================================
                SCROLLABLE NAVIGATION
                ================================================== */}

            <div
              ref={navScrollRef}
              className="
                flex-1
                min-w-0
                overflow-x-auto
                overflow-y-hidden
                scroll-smooth
                pb-1
              "
              style={{
                scrollbarWidth: "thin",
                scrollbarColor:
                  "#22c55e #18181b"
              }}
            >

              <div
                className="
                  flex
                  items-center
                  gap-2
                  w-max
                  min-w-max
                "
              >

                {navLinks.map(
                  (item, index) => (

                    <Link
                      key={index}
                      to={item.path}

                      className={`
                        shrink-0
                        px-3
                        py-2.5
                        rounded-2xl
                        flex
                        items-center
                        gap-2
                        transition-all
                        duration-300
                        font-semibold
                        border
                        whitespace-nowrap

                        ${
                          isActive(item.path)

                            ? `
                              bg-green-500
                              text-black
                              border-green-400
                              shadow-lg
                              shadow-green-500/10
                            `

                            : `
                              border-transparent
                              text-zinc-300
                              hover:bg-zinc-900
                              hover:text-green-400
                            `
                        }
                      `}
                    >

                      {item.icon}


                      <span>
                        {item.name}
                      </span>

                    </Link>

                  )
                )}


                {/* ==================================================
                    LOGOUT
                    ================================================== */}

                <button
                  type="button"
                  onClick={handleLogout}

                  className="
                    shrink-0
                    px-3
                    py-2.5
                    rounded-2xl
                    flex
                    items-center
                    gap-2
                    font-semibold
                    text-red-400
                    border
                    border-transparent
                    hover:bg-red-500/10
                    hover:border-red-500/20
                    transition-all
                    duration-300
                    whitespace-nowrap
                  "
                >

                  <LogOut
                    size={18}
                  />

                  Logout

                </button>

              </div>

            </div>


            {/* ==================================================
                RIGHT ARROW
                ================================================== */}

            <button
              type="button"
              onClick={scrollNavRight}
              disabled={!canScrollRight}
              aria-label="Scroll navigation right"
              className={`
                shrink-0
                w-10
                h-10
                rounded-xl
                flex
                items-center
                justify-center
                border
                transition-all
                duration-300

                ${
                  canScrollRight

                    ? `
                      bg-zinc-900
                      border-zinc-800
                      text-green-400
                      hover:bg-zinc-800
                      hover:border-green-500/40
                    `

                    : `
                      bg-zinc-950
                      border-zinc-900
                      text-zinc-700
                      cursor-not-allowed
                    `
                }
              `}
            >

              <ChevronRight
                size={20}
              />

            </button>

          </div>


          {/* ==================================================
              RIGHT SIDE
              ================================================== */}

          <div
            className="
              hidden
              xl:flex
              items-center
              gap-3
              shrink-0
            "
          >

            {/* =================================================
                NOTIFICATIONS
                ================================================= */}

            <Link
              to="/notifications"

              className={`
                relative
                bg-zinc-900
                border
                p-3
                rounded-2xl
                transition

                ${
                  isActive("/notifications")

                    ? "border-green-500"

                    : "border-zinc-800"
                }
              `}
            >

              <Bell
                size={21}
                className="text-green-400"
              />


              {notificationCount > 0 && (

                <span
                  className="
                    absolute
                    -top-1
                    -right-1
                    bg-red-500
                    min-w-[20px]
                    h-5
                    px-1
                    rounded-full
                    text-xs
                    flex
                    items-center
                    justify-center
                    font-bold
                    text-white
                  "
                >

                  {notificationCount}

                </span>

              )}

            </Link>


            {/* =================================================
                PROFILE
                ================================================= */}

            <div
              className="relative"
            >

              <button
                type="button"

                onClick={() =>
                  setProfileOpen(
                    !profileOpen
                  )
                }

                className="
                  flex
                  items-center
                  gap-3
                  bg-zinc-900
                  border
                  border-green-500/10
                  px-3
                  py-2
                  rounded-3xl
                  max-w-[210px]
                "
              >

                <div
                  className="
                    bg-green-500/10
                    p-2.5
                    rounded-2xl
                    shrink-0
                  "
                >

                  <User
                    size={21}
                    className="text-green-400"
                  />

                </div>


                <div
                  className="text-left min-w-0"
                >

                  <h2
                    className="
                      font-black
                      text-white
                      text-sm
                      truncate
                    "
                  >
                    {userData.name}
                  </h2>


                  <div
                    className="
                      flex
                      items-center
                      gap-1
                      mt-1
                    "
                  >

                    <Sparkles
                      size={11}
                      className="text-green-400"
                    />


                    <p
                      className="
                        text-green-400
                        text-[10px]
                        font-semibold
                      "
                    >
                      Premium User
                    </p>

                  </div>

                </div>


                <ChevronDown
                  size={17}

                  className={`
                    text-zinc-400
                    transition
                    duration-300
                    shrink-0

                    ${
                      profileOpen
                        ? "rotate-180"
                        : ""
                    }
                  `}
                />

              </button>


              {/* =================================================
                  PROFILE DROPDOWN
                  ================================================= */}

              {profileOpen && (

                <div
                  className="
                    absolute
                    right-0
                    mt-4
                    w-72
                    bg-zinc-900
                    border
                    border-green-500/10
                    rounded-3xl
                    p-5
                    shadow-2xl
                  "
                >

                  <div
                    className="
                      bg-black
                      border
                      border-zinc-800
                      rounded-3xl
                      p-5
                      mb-5
                    "
                  >

                    <div
                      className="
                        flex
                        items-center
                        gap-4
                      "
                    >

                      <div
                        className="
                          bg-green-500/10
                          p-4
                          rounded-2xl
                        "
                      >

                        <User
                          size={26}
                          className="text-green-400"
                        />

                      </div>


                      <div>

                        <h2
                          className="
                            text-xl
                            font-black
                            text-white
                          "
                        >
                          {userData.name}
                        </h2>


                        <p
                          className="
                            text-zinc-500
                            text-sm
                            mt-1
                          "
                        >
                          {userData.email}
                        </p>

                      </div>

                    </div>

                  </div>


                  <div
                    className="space-y-3"
                  >

                    {/* PROFILE */}

                    <Link
                      to="/profile"

                      onClick={() =>
                        setProfileOpen(false)
                      }

                      className="
                        flex
                        items-center
                        gap-4
                        px-5
                        py-4
                        rounded-2xl
                        bg-black
                        hover:bg-zinc-800
                        transition
                      "
                    >

                      <User
                        size={20}
                        className="text-green-400"
                      />

                      <span
                        className="font-semibold"
                      >
                        Profile
                      </span>

                    </Link>


                    {/* TRACKERS */}

                    <Link
                      to="/trackers"

                      onClick={() =>
                        setProfileOpen(false)
                      }

                      className="
                        flex
                        items-center
                        gap-4
                        px-5
                        py-4
                        rounded-2xl
                        bg-black
                        hover:bg-zinc-800
                        transition
                      "
                    >

                      <Activity
                        size={20}
                        className="text-green-400"
                      />

                      <span
                        className="font-semibold"
                      >
                        Trackers
                      </span>

                    </Link>


                    {/* DAILY NOTES */}

                    <Link
                      to="/daily-notes"

                      onClick={() =>
                        setProfileOpen(false)
                      }

                      className="
                        flex
                        items-center
                        gap-4
                        px-5
                        py-4
                        rounded-2xl
                        bg-black
                        hover:bg-zinc-800
                        transition
                      "
                    >

                      <ClipboardPenLine
                        size={20}
                        className="text-green-400"
                      />

                      <span
                        className="font-semibold"
                      >
                        Daily Notes
                      </span>

                    </Link>


                    {/* PERSONAL RECOMMENDATIONS */}

                    <Link
                      to="/recommendations"

                      onClick={() =>
                        setProfileOpen(false)
                      }

                      className="
                        flex
                        items-center
                        gap-4
                        px-5
                        py-4
                        rounded-2xl
                        bg-black
                        hover:bg-zinc-800
                        transition
                      "
                    >

                      <Sparkles
                        size={20}
                        className="text-green-400"
                      />

                      <span
                        className="
                          font-semibold
                          whitespace-nowrap
                        "
                      >
                        Personal Recommendations
                      </span>

                    </Link>


                    {/* LOGOUT */}

                    <button
                      type="button"
                      onClick={handleLogout}

                      className="
                        w-full
                        mt-4
                        bg-red-500
                        hover:bg-red-600
                        py-4
                        rounded-2xl
                        font-bold
                        transition-all
                        flex
                        items-center
                        justify-center
                        gap-3
                      "
                    >

                      <LogOut
                        size={20}
                      />

                      Logout

                    </button>

                  </div>

                </div>

              )}

            </div>

          </div>


          {/* ==================================================
              MOBILE MENU BUTTON
              ================================================== */}

          <button
            type="button"

            onClick={() =>
              setMenuOpen(
                !menuOpen
              )
            }

            className="
              xl:hidden
              ml-auto
              bg-zinc-900
              border
              border-zinc-800
              p-3
              rounded-2xl
              shrink-0
            "
          >

            {menuOpen

              ? (

                <X
                  size={28}
                  className="text-white"
                />

              )

              : (

                <Menu
                  size={28}
                  className="text-white"
                />

              )

            }

          </button>

        </div>


        {/* ====================================================
            MOBILE MENU
            ==================================================== */}

        {menuOpen && (

          <div
            className="
              xl:hidden
              bg-black/95
              border-t
              border-green-500/10
              px-5
              py-5
            "
          >

            <div
              className="
                grid
                grid-cols-2
                gap-3
              "
            >

              {navLinks.map(
                (item, index) => (

                  <Link
                    key={index}
                    to={item.path}

                    onClick={() =>
                      setMenuOpen(false)
                    }

                    className={`
                      px-4
                      py-4
                      rounded-2xl
                      flex
                      items-center
                      gap-3
                      font-semibold

                      ${
                        isActive(item.path)

                          ? `
                            bg-green-500
                            text-black
                          `

                          : `
                            bg-zinc-900
                            text-zinc-300
                          `
                      }
                    `}
                  >

                    {item.icon}

                    <span>
                      {item.name}
                    </span>

                  </Link>

                )
              )}


              {/* NOTIFICATIONS */}

              <Link
                to="/notifications"

                onClick={() =>
                  setMenuOpen(false)
                }

                className={`
                  px-4
                  py-4
                  rounded-2xl
                  flex
                  items-center
                  gap-3
                  font-semibold

                  ${
                    isActive("/notifications")

                      ? `
                        bg-green-500
                        text-black
                      `

                      : `
                        bg-zinc-900
                        text-zinc-300
                      `
                  }
                `}
              >

                <Bell
                  size={18}
                />

                Notifications

              </Link>


              {/* LOGOUT */}

              <button
                type="button"
                onClick={handleLogout}

                className="
                  px-4
                  py-4
                  rounded-2xl
                  flex
                  items-center
                  gap-3
                  font-semibold
                  bg-red-500/10
                  text-red-400
                  border
                  border-red-500/20
                "
              >

                <LogOut
                  size={18}
                />

                Logout

              </button>

            </div>

          </div>

        )}

      </nav>


      {/* ======================================================
          MOBILE BOTTOM NAV
          ====================================================== */}

      <div
        className="
          xl:hidden
          fixed
          bottom-0
          left-0
          w-full
          z-50
          bg-black/95
          border-t
          border-green-500/10
        "
      >

        <div
          className="
            grid
            grid-cols-5
          "
        >

          {mobileBottomNav.map(
            (item, index) => (

              <Link
                key={index}
                to={item.path}

                className={`
                  flex
                  flex-col
                  items-center
                  justify-center
                  py-4

                  ${
                    isActive(item.path)

                      ? "text-green-400"

                      : "text-zinc-500"
                  }
                `}
              >

                {item.icon}

              </Link>

            )
          )}

        </div>

      </div>

    </>

  )

}


export default Navbar
