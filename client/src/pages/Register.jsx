import { useState } from "react"

import {
  Link,
  useNavigate
} from "react-router-dom"

import {
  Brain,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Dumbbell,
  HeartPulse,
  UserPlus
} from "lucide-react"

import {
  registerUser
} from "../api/authApi"


function Register() {

  const navigate =
    useNavigate()


  // ============================================================
  // FORM STATE
  // ============================================================

  const [formData, setFormData] =
    useState({

      name: "",

      email: "",

      password: ""

    })


  const [loading, setLoading] =
    useState(false)

  const [passwordVisible, setPasswordVisible] =
    useState(false)


  const [passwordFocused, setPasswordFocused] =
    useState(false)


  const [nameFocused, setNameFocused] =
    useState(false)


  const [emailFocused, setEmailFocused] =
    useState(false)


  // ============================================================
  // HANDLE INPUT
  // ============================================================

  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target


    setFormData((prev) => ({

      ...prev,

      [name]: value

    }))

  }


  // ============================================================
  // HANDLE REGISTER
  // ============================================================

  const handleSubmit = async (e) => {

    e.preventDefault()

    setLoading(true)


    try {

      // ========================================================
      // API REGISTER
      // ========================================================

      const data =
        await registerUser(
          formData
        )


      // ========================================================
      // SAVE TOKEN
      // ========================================================

      localStorage.setItem(

        "token",

        data?.token || ""

      )


      // ========================================================
      // CREATE USER OBJECT
      // ========================================================

      const currentUser = {

        name:
          formData.name,

        email:
          formData.email,

        createdAt:
          new Date().toISOString()

      }


      // ========================================================
      // SAVE CURRENT USER
      // ========================================================

      localStorage.setItem(

        "user",

        JSON.stringify(
          currentUser
        )

      )


      // ========================================================
      // LOGIN STATUS
      // ========================================================

      localStorage.setItem(

        "isLoggedIn",

        "true"

      )


      // ========================================================
      // CREATE UNIQUE PROFILE
      // ========================================================

      const profileKey =
        `fitnessProfile_${formData.email}`


      // CHECK EXISTING PROFILE

      const existingProfile =
        localStorage.getItem(
          profileKey
        )


      // ONLY CREATE IF NOT EXISTS

      if (!existingProfile) {

        const newProfile = {

          name:
            formData.name,

          age: "",

          gender:
            "Male",

          height: "",

          weight: "",

          goal:
            "Muscle Gain",

          targetCalories:
            2500,

          targetWater:
            4,

          targetSleep:
            8,

          email:
            formData.email,

          createdAt:
            new Date().toISOString()

        }


        localStorage.setItem(

          profileKey,

          JSON.stringify(
            newProfile
          )

        )

      }


      // ========================================================
      // STORAGE EVENT
      // ========================================================

      window.dispatchEvent(

        new Event("storage")

      )


      // ========================================================
      // SUCCESS
      // ========================================================

      alert(
        `Welcome to FitSync, ${formData.name}! 🚀`
      )


      // ========================================================
      // REDIRECT
      // ========================================================

      navigate("/dashboard")

    }

    catch (error) {

      console.log(error)


      alert(

        error?.response?.data?.message ||

        "Registration Failed"

      )

    }

    finally {

      setLoading(false)

    }

  }


  // ============================================================
  // COACH MESSAGE
  // ============================================================

  const getCoachMessage = () => {

    if (passwordFocused) {

      return "Shhh... keep your password secret. 🙈"

    }


    if (formData.password.length > 0) {

      return "Great! Your account will be protected securely. 🔐"

    }


    if (formData.email.length > 0) {

      return `Nice email, ${formData.name || "future athlete"}! 📧`

    }


    if (formData.name.length > 0) {

      return `Great to meet you, ${formData.name}! 👋`

    }


    if (nameFocused) {

      return "What should I call you? 😊"

    }


    if (emailFocused) {

      return "Now enter your email and let's get started! 🚀"

    }


    return "Create your FitSync account and start your fitness journey! 💪"

  }


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="min-h-screen bg-black text-white relative overflow-hidden">


      {/* ========================================================
          PREMIUM BACKGROUND
      ======================================================== */}

      <div className="absolute inset-0 pointer-events-none">


        {/* VIOLET GLOW */}

        <div
          className="absolute
            -top-48
            -left-48
            w-[700px]
            h-[700px]
            bg-violet-600/20
            rounded-full
            blur-[170px]
            animate-pulse"
        />


        {/* CYAN GLOW */}

        <div
          className="absolute
            top-[20%]
            left-[40%]
            w-[400px]
            h-[400px]
            bg-cyan-500/10
            rounded-full
            blur-[150px]"
        />


        {/* EMERALD GLOW */}

        <div
          className="absolute
            bottom-[-250px]
            right-[-200px]
            w-[700px]
            h-[700px]
            bg-emerald-500/15
            rounded-full
            blur-[170px]
            animate-pulse"
        />


        {/* PURPLE SIDE GLOW */}

        <div
          className="absolute
            top-[40%]
            right-[5%]
            w-[300px]
            h-[300px]
            bg-purple-500/10
            rounded-full
            blur-[130px]"
        />


        {/* GRID */}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",

            backgroundSize:
              "60px 60px"
          }}
        />


        {/* FLOATING RINGS */}

        <div
          className="absolute
            top-16
            left-[7%]
            w-24
            h-24
            border
            border-violet-400/40
            rounded-full
            animate-[spin_10s_linear_infinite]"
        />


        <div
          className="absolute
            top-20
            left-[7%]
            w-14
            h-14
            border
            border-cyan-400/20
            rounded-full
            animate-[spin_6s_linear_infinite_reverse]"
        />


        <div
          className="absolute
            bottom-20
            right-[8%]
            w-16
            h-16
            border
            border-cyan-400/30
            rounded-full
            animate-[spin_8s_linear_infinite]"
        />


        {/* FLOATING DOTS */}

        <div
          className="absolute
            top-[30%]
            right-[25%]
            w-2
            h-2
            bg-cyan-400
            rounded-full
            animate-ping"
        />


        <div
          className="absolute
            top-[65%]
            left-[25%]
            w-2
            h-2
            bg-violet-400
            rounded-full
            animate-ping"
        />

      </div>


      {/* ========================================================
          MAIN LAYOUT
      ======================================================== */}

      <div
        className="relative
          z-10
          min-h-screen
          flex
          items-center
          justify-center
          px-6
          py-16"
      >


        <div
          className="w-full
            max-w-7xl
            grid
            lg:grid-cols-2
            gap-10
            lg:gap-16
            items-center"
        >


          {/* ====================================================
              LEFT SIDE — AI COACH
          ==================================================== */}

          <div
            className="hidden
              lg:flex
              flex-col
              items-center
              justify-center
              relative
              min-h-[650px]"
          >


            {/* BRAND */}

            <div
              className="absolute
                top-0
                left-0
                flex
                items-center
                gap-3"
            >


              <div
                className="w-12
                  h-12
                  rounded-2xl
                  bg-gradient-to-br
                  from-violet-500/20
                  to-cyan-500/10
                  border
                  border-violet-400/30
                  flex
                  items-center
                  justify-center
                  shadow-[0_0_30px_rgba(139,92,246,0.15)]"
              >

                <Brain
                  size={28}
                  className="text-violet-400"
                />

              </div>


              <div>

                <h2 className="text-2xl font-black">

                  <span
                    className="text-transparent
                      bg-clip-text
                      bg-gradient-to-r
                      from-violet-400
                      via-cyan-300
                      to-emerald-400"
                  >

                    FitSync

                  </span>

                  {" "}

                  <span className="text-white">

                    Pro

                  </span>

                </h2>


                <p className="text-xs text-zinc-500">

                  AI Fitness Platform

                </p>

              </div>

            </div>


            {/* ==================================================
                COACH AREA
            ================================================== */}

            <div className="relative mt-16">


              {/* OUTER GLOW */}

              <div
                className="absolute
                  inset-[-70px]
                  bg-gradient-to-r
                  from-violet-500/10
                  via-cyan-500/10
                  to-emerald-500/10
                  rounded-full
                  blur-[80px]"
              />


              {/* COACH CIRCLE */}

              <div
                className="relative
                  w-[310px]
                  h-[310px]
                  rounded-full
                  bg-gradient-to-br
                  from-[#11111a]
                  via-[#09090b]
                  to-black
                  border
                  border-violet-400/30
                  shadow-[0_0_90px_rgba(139,92,246,0.18)]
                  flex
                  items-center
                  justify-center
                  overflow-hidden"
              >


                {/* ROTATING RINGS */}

                <div
                  className="absolute
                    inset-4
                    rounded-full
                    border
                    border-violet-400/20
                    animate-[spin_12s_linear_infinite]"
                />


                <div
                  className="absolute
                    inset-8
                    rounded-full
                    border-dashed
                    border
                    border-cyan-400/15
                    animate-[spin_18s_linear_infinite_reverse]"
                />


                {/* ORBIT DOT */}

                <div
                  className="absolute
                    top-5
                    left-1/2
                    -translate-x-1/2
                    w-2
                    h-2
                    bg-cyan-400
                    rounded-full
                    shadow-[0_0_15px_rgba(6,182,212,0.8)]
                    animate-pulse"
                />


                {/* =================================================
                    HUMAN / AI COACH
                ================================================= */}

                <div className="relative w-[190px] h-[230px]">


                  {/* HAIR */}

                  <div
                    className="absolute
                      top-2
                      left-[38px]
                      w-[115px]
                      h-[85px]
                      bg-gradient-to-br
                      from-zinc-700
                      to-zinc-950
                      rounded-[55%_55%_35%_35%]
                      rotate-[-4deg]
                      border
                      border-zinc-600
                      shadow-xl"
                  >

                    <div
                      className="absolute
                        top-3
                        left-5
                        w-16
                        h-5
                        bg-zinc-600/70
                        rounded-full
                        rotate-[-15deg]"
                    />


                    <div
                      className="absolute
                        top-7
                        right-4
                        w-10
                        h-8
                        bg-zinc-950
                        rounded-full
                        rotate-[20deg]"
                    />

                  </div>


                  {/* FACE */}

                  <div
                    className="absolute
                      top-[48px]
                      left-[45px]
                      w-[105px]
                      h-[125px]
                      bg-gradient-to-br
                      from-orange-200
                      via-orange-100
                      to-orange-300
                      rounded-[48%_48%_45%_45%]
                      shadow-lg"
                  >


                    {/* EARS */}

                    <div
                      className="absolute
                        left-[-9px]
                        top-[55px]
                        w-5
                        h-9
                        bg-orange-200
                        rounded-full"
                    />


                    <div
                      className="absolute
                        right-[-9px]
                        top-[55px]
                        w-5
                        h-9
                        bg-orange-200
                        rounded-full"
                    />


                    {/* EYEBROWS */}

                    <div
                      className="absolute
                        top-[42px]
                        left-[19px]
                        w-[22px]
                        h-2
                        bg-zinc-800
                        rounded-full
                        rotate-[-4deg]"
                    />


                    <div
                      className="absolute
                        top-[42px]
                        right-[19px]
                        w-[22px]
                        h-2
                        bg-zinc-800
                        rounded-full
                        rotate-[4deg]"
                    />


                    {/* EYES */}

                    {!passwordFocused ? (

                      <>

                        <div
                          className="absolute
                            top-[51px]
                            left-[25px]
                            w-4
                            h-5
                            bg-zinc-900
                            rounded-full"
                        >

                          <div
                            className="absolute
                              top-1
                              left-1
                              w-1.5
                              h-1.5
                              bg-white
                              rounded-full"
                          />

                        </div>


                        <div
                          className="absolute
                            top-[51px]
                            right-[25px]
                            w-4
                            h-5
                            bg-zinc-900
                            rounded-full"
                        >

                          <div
                            className="absolute
                              top-1
                              left-1
                              w-1.5
                              h-1.5
                              bg-white
                              rounded-full"
                          />

                        </div>

                      </>

                    ) : (

                      <>

                        {/* CLOSED LEFT EYE */}

                        <div
                          className="absolute
                            top-[56px]
                            left-[22px]
                            w-[22px]
                            h-2
                            border-t-2
                            border-zinc-800
                            rounded-full
                            rotate-[8deg]"
                        />


                        {/* CLOSED RIGHT EYE */}

                        <div
                          className="absolute
                            top-[56px]
                            right-[22px]
                            w-[22px]
                            h-2
                            border-t-2
                            border-zinc-800
                            rounded-full
                            rotate-[-8deg]"
                        />

                      </>

                    )}


                    {/* NOSE */}

                    <div
                      className="absolute
                        top-[65px]
                        left-[49px]
                        w-2
                        h-5
                        bg-orange-300
                        rounded-full"
                    />


                    {/* SMILE */}

                    <div
                      className={`absolute
                        top-[86px]
                        left-[34px]
                        w-[38px]
                        h-[18px]
                        border-b-[3px]
                        border-zinc-800
                        rounded-full
                        transition-all
                        duration-300
                        ${
                          passwordFocused
                            ? "scale-75"
                            : "scale-100"
                        }`}
                    />


                    {/* CHEEKS */}

                    <div
                      className="absolute
                        top-[78px]
                        left-[10px]
                        w-5
                        h-3
                        bg-pink-300/40
                        rounded-full"
                    />


                    <div
                      className="absolute
                        top-[78px]
                        right-[10px]
                        w-5
                        h-3
                        bg-pink-300/40
                        rounded-full"
                    />

                  </div>


                  {/* NECK */}

                  <div
                    className="absolute
                      top-[160px]
                      left-[77px]
                      w-[40px]
                      h-[35px]
                      bg-orange-200
                      rounded-b-xl"
                  />


                  {/* HOODIE */}

                  <div
                    className="absolute
                      top-[180px]
                      left-[25px]
                      w-[145px]
                      h-[70px]
                      bg-gradient-to-br
                      from-violet-950
                      via-zinc-900
                      to-black
                      rounded-t-[60px]
                      border
                      border-violet-500/30"
                  >


                    {/* HOODIE LIGHT */}

                    <div
                      className="absolute
                        top-4
                        left-5
                        right-5
                        h-1
                        bg-gradient-to-r
                        from-violet-400
                        via-cyan-400
                        to-emerald-400
                        rounded-full
                        shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                    />


                    {/* BRAIN LOGO */}

                    <div
                      className="absolute
                        bottom-5
                        left-1/2
                        -translate-x-1/2"
                    >

                      <Brain
                        size={30}
                        className="text-cyan-400"
                      />

                    </div>

                  </div>

                </div>


                {/* STATUS */}

                <div
                  className="absolute
                    bottom-7
                    right-8
                    flex
                    items-center
                    gap-2
                    bg-black/80
                    border
                    border-cyan-400/30
                    rounded-full
                    px-3
                    py-2
                    backdrop-blur-md"
                >

                  <span
                    className="w-2.5
                      h-2.5
                      bg-emerald-400
                      rounded-full
                      animate-pulse
                      shadow-[0_0_10px_rgba(16,185,129,0.8)]"
                  />

                  <span className="text-xs text-cyan-300">

                    AI Online

                  </span>

                </div>

              </div>


              {/* ==================================================
                  SPEECH BUBBLE
              ================================================== */}

              <div
                className="absolute
                  -right-36
                  top-5
                  w-64
                  bg-[#0b0b12]/95
                  border
                  border-violet-400/30
                  rounded-3xl
                  p-5
                  shadow-[0_20px_60px_rgba(0,0,0,0.6)]
                  backdrop-blur-xl"
              >


                <div
                  className="absolute
                    left-[-10px]
                    top-8
                    w-5
                    h-5
                    bg-[#0b0b12]
                    border-l
                    border-b
                    border-violet-400/30
                    rotate-45"
                />


                <div
                  className="flex
                    items-center
                    gap-2
                    mb-3"
                >

                  <Sparkles
                    size={16}
                    className="text-cyan-400"
                  />

                  <span
                    className="text-transparent
                      bg-clip-text
                      bg-gradient-to-r
                      from-violet-400
                      to-cyan-400
                      text-xs
                      font-bold
                      uppercase
                      tracking-wider"
                  >

                  FitSync Coach

                  </span>

                </div>


                <p
                  className="text-zinc-200
                    text-sm
                    leading-relaxed"
                >

                  {getCoachMessage()}

                </p>

              </div>

            </div>


            {/* ==================================================
                LEFT CONTENT
            ================================================== */}

            <div
              className="mt-14
                text-center
                max-w-xl"
            >


              <h1
                className="text-4xl
                  xl:text-5xl
                  font-black
                  leading-tight"
              >

                Start Your

                <span
                  className="block
                    text-transparent
                    bg-clip-text
                    bg-gradient-to-r
                    from-violet-400
                    via-cyan-300
                    to-emerald-400"
                >

                  AI Fitness Journey

                </span>

              </h1>


              <p
                className="mt-5
                  text-zinc-400
                  text-lg
                  leading-relaxed"
              >

                Build healthier habits,
                track your progress and
                unlock personalized fitness
                recommendations with FitSync.

              </p>


              <div
                className="mt-8
                  flex
                  flex-wrap
                  justify-center
                  gap-3"
              >


                <div
                  className="flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-full
                    bg-violet-500/5
                    border
                    border-violet-400/20
                    text-zinc-400
                    text-sm"
                >

                  <Dumbbell
                    size={15}
                    className="text-violet-400"
                  />

                  Smart Fitness

                </div>


                <div
                  className="flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-full
                    bg-cyan-500/5
                    border
                    border-cyan-400/20
                    text-zinc-400
                    text-sm"
                >

                  <HeartPulse
                    size={15}
                    className="text-cyan-400"
                  />

                  Health Tracking

                </div>


                <div
                  className="flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-full
                    bg-emerald-500/5
                    border
                    border-emerald-400/20
                    text-zinc-400
                    text-sm"
                >

                  <Sparkles
                    size={15}
                    className="text-emerald-400"
                  />

                  AI Recommendations

                </div>

              </div>

            </div>

          </div>


          {/* ====================================================
              RIGHT SIDE — REGISTER
          ==================================================== */}

          <div className="flex justify-center">


            <div className="w-full max-w-[500px]">


              {/* REGISTER CARD */}

              <div
                className="relative
                  bg-[#0b0b10]/90
                  backdrop-blur-2xl
                  border
                  border-violet-400/20
                  rounded-[32px]
                  p-8
                  md:p-10
                  shadow-[0_25px_100px_rgba(0,0,0,0.75)]
                  overflow-hidden"
              >


                {/* CARD GLOW */}

                <div
                  className="absolute
                    top-[-180px]
                    left-1/2
                    -translate-x-1/2
                    w-[500px]
                    h-[320px]
                    bg-gradient-to-r
                    from-violet-500/15
                    via-cyan-500/10
                    to-emerald-500/10
                    rounded-full
                    blur-[100px]"
                />


                {/* TOP LIGHT */}

                <div
                  className="absolute
                    top-0
                    left-[15%]
                    right-[15%]
                    h-px
                    bg-gradient-to-r
                    from-transparent
                    via-violet-400/70
                    to-transparent"
                />


                <div className="relative">


                  {/* MOBILE BRAND */}

                  <div
                    className="lg:hidden
                      flex
                      justify-center
                      mb-8"
                  >

                    <div
                      className="flex
                        items-center
                        gap-3"
                    >

                      <div
                        className="w-12
                          h-12
                          rounded-2xl
                          bg-violet-500/10
                          border
                          border-violet-400/30
                          flex
                          items-center
                          justify-center"
                      >

                        <Brain
                          size={27}
                          className="text-violet-400"
                        />

                      </div>


                      <div>

                        <h2 className="text-2xl font-black">

                          <span
                            className="text-transparent
                              bg-clip-text
                              bg-gradient-to-r
                              from-violet-400
                              to-cyan-400"
                          >

                            FitSync

                          </span>

                          {" "}Pro

                        </h2>


                        <p className="text-xs text-zinc-500">

                            AI Fitness Platform

                        </p>

                      </div>

                    </div>

                  </div>


                  {/* ==================================================
                      TITLE
                  ================================================== */}

                  <div
                    className="text-center
                      mb-9"
                  >


                    <div
                      className="inline-flex
                        items-center
                        gap-2
                        px-4
                        py-2
                        rounded-full
                        bg-violet-500/10
                        border
                        border-violet-400/20
                        mb-5"
                    >

                      <UserPlus
                        size={16}
                        className="text-cyan-400"
                      />

                      <span className="text-cyan-300 text-xs font-semibold">

                        Create Account

                      </span>

                    </div>


                    <h1
                      className="text-5xl
                        md:text-6xl
                        font-black"
                    >

                      <span
                        className="text-transparent
                          bg-clip-text
                          bg-gradient-to-r
                          from-violet-400
                          via-cyan-300
                          to-emerald-400"
                      >

                        FitSync

                      </span>

                      {" "}

                      <span className="text-white">

                        Pro

                      </span>

                    </h1>


                    <p
                      className="text-zinc-400
                        mt-4
                        text-lg"
                    >

                      Create your AI fitness account

                    </p>

                  </div>


                  {/* ==================================================
                      FORM
                  ================================================== */}

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >


                    {/* NAME */}

                    <div>

                      <label
                        className="flex
                          items-center
                          gap-2
                          text-sm
                          font-semibold
                          text-zinc-300
                          mb-3"
                      >

                        <User
                          size={17}
                          className="text-violet-400"
                        />

                        Full Name

                      </label>


                      <div
                        className={`relative transition-all duration-300 ${
                          nameFocused
                            ? "scale-[1.01]"
                            : ""
                        }`}
                      >

                        <input
                          type="text"
                          name="name"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() =>
                            setNameFocused(true)
                          }
                          onBlur={() =>
                            setNameFocused(false)
                          }
                          className="w-full
                            p-5
                            pr-14
                            rounded-2xl
                            bg-zinc-900/90
                            border
                            border-zinc-700
                            outline-none
                            text-white
                            placeholder:text-zinc-600
                            focus:border-violet-400
                            focus:ring-4
                            focus:ring-violet-500/10
                            transition-all"
                          required
                          autoComplete="name"
                        />


                        <User
                          size={21}
                          className={`absolute
                            right-5
                            top-1/2
                            -translate-y-1/2
                            transition-colors ${
                              nameFocused
                                ? "text-violet-400"
                                : "text-zinc-600"
                            }`}
                        />

                      </div>


                      {/* NAME GREETING */}

                      {formData.name && (

                        <p
                          className="mt-2
                            ml-1
                            text-sm
                            text-violet-400/80"
                        >

                          Nice to meet you, {formData.name}! 👋

                        </p>

                      )}

                    </div>


                    {/* EMAIL */}

                    <div>

                      <label
                        className="flex
                          items-center
                          gap-2
                          text-sm
                          font-semibold
                          text-zinc-300
                          mb-3"
                      >

                        <Mail
                          size={17}
                          className="text-cyan-400"
                        />

                        Email

                      </label>


                      <div
                        className={`relative transition-all duration-300 ${
                          emailFocused
                            ? "scale-[1.01]"
                            : ""
                        }`}
                      >

                        <input
                          type="email"
                          name="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() =>
                            setEmailFocused(true)
                          }
                          onBlur={() =>
                            setEmailFocused(false)
                          }
                          className="w-full
                            p-5
                            pr-14
                            rounded-2xl
                            bg-zinc-900/90
                            border
                            border-zinc-700
                            outline-none
                            text-white
                            placeholder:text-zinc-600
                            focus:border-cyan-400
                            focus:ring-4
                            focus:ring-cyan-500/10
                            transition-all"
                          required
                          autoComplete="email"
                        />


                        <Mail
                          size={21}
                          className={`absolute
                            right-5
                            top-1/2
                            -translate-y-1/2
                            transition-colors ${
                              emailFocused
                                ? "text-cyan-400"
                                : "text-zinc-600"
                            }`}
                        />

                      </div>

                    </div>


                    {/* PASSWORD */}

                    <div>

                      <label
                        className="flex
                          items-center
                          gap-2
                          text-sm
                          font-semibold
                          text-zinc-300
                          mb-3"
                      >

                        <Lock
                          size={17}
                          className="text-violet-400"
                        />

                        Password

                      </label>


                      <div className="relative">

                        <input
                          type={passwordVisible ? "text" : "password"}
                          name="password"
                          placeholder="Create a password"
                          value={formData.password}
                          onChange={handleChange}
                          onFocus={() =>
                            setPasswordFocused(true)
                          }
                          onBlur={() =>
                            setPasswordFocused(false)
                          }
                          className="w-full
                            p-5
                            pr-14
                            rounded-2xl
                            bg-zinc-900/90
                            border
                            border-zinc-700
                            outline-none
                            text-white
                            placeholder:text-zinc-600
                            focus:border-cyan-400
                            focus:ring-4
                            focus:ring-cyan-500/10
                            transition-all"
                          required
                          autoComplete="new-password"
                        />


                        <button
                          type="button"
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => setPasswordVisible((visible) => !visible)}
                          aria-label={passwordVisible ? "Hide password" : "Show password"}
                          aria-pressed={passwordVisible}
                          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 transition-colors hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        >
                          {passwordVisible ? <EyeOff size={21} /> : <Eye size={21} />}
                        </button>

                      </div>


                      {/* PASSWORD SECURITY */}

                      {passwordFocused && (

                        <div
                          className="mt-2
                            ml-1
                            flex
                            items-center
                            gap-2
                            text-xs
                            text-cyan-400/80"
                        >

                          <ShieldCheck
                            size={14}
                          />

                          Your password is private and secure

                        </div>

                      )}

                    </div>


                    {/* ==================================================
                        REGISTER BUTTON
                    ================================================== */}

                    <button
                      type="submit"
                      disabled={loading}
                      className="group
                        relative
                        w-full
                        overflow-hidden
                        bg-gradient-to-r
                        from-violet-500
                        via-cyan-400
                        to-emerald-400
                        bg-[length:200%_100%]
                        hover:bg-right
                        disabled:opacity-50
                        transition-all
                        duration-500
                        p-5
                        rounded-2xl
                        font-bold
                        text-lg
                        text-black
                        shadow-[0_0_35px_rgba(139,92,246,0.25)]
                        hover:shadow-[0_0_55px_rgba(6,182,212,0.35)]
                        hover:scale-[1.01]
                        active:scale-[0.99]
                        flex
                        items-center
                        justify-center
                        gap-3"
                    >

                      {loading ? (

                        <>

                          <div
                            className="w-5
                              h-5
                              border-2
                              border-black/30
                              border-t-black
                              rounded-full
                              animate-spin"
                          />

                          Creating Account...

                        </>

                      ) : (

                        <>

                          Create Account

                          <ArrowRight
                            size={22}
                            className="group-hover:translate-x-1 transition-transform"
                          />

                        </>

                      )}

                    </button>

                  </form>


                  {/* ==================================================
                      LOGIN LINK
                  ================================================== */}

                  <div
                    className="mt-8
                      text-center"
                  >

                    <p className="text-zinc-500">

                      Already have an account?

                    </p>


                    <Link
                      to="/login"
                      className="inline-flex
                        items-center
                        gap-2
                        mt-3
                        text-transparent
                        bg-clip-text
                        bg-gradient-to-r
                        from-violet-400
                        to-cyan-400
                        font-bold
                        hover:from-cyan-400
                        hover:to-emerald-400
                        transition-all
                        group"
                    >

                      Login Now

                      <ArrowRight
                        size={18}
                        className="text-cyan-400
                          group-hover:translate-x-1
                          transition-transform"
                      />

                    </Link>

                  </div>


                  {/* ==================================================
                      SECURITY
                  ================================================== */}

                  <div
                    className="mt-9
                      pt-7
                      border-t
                      border-zinc-800"
                  >

                    <div
                      className="flex
                        items-center
                        justify-center
                        gap-6
                        text-xs
                        text-zinc-600"
                    >


                      <span
                        className="flex
                          items-center
                          gap-2"
                      >

                        <ShieldCheck
                          size={15}
                          className="text-emerald-400/70"
                        />

                        Secure

                      </span>


                      <span
                        className="w-1
                          h-1
                          bg-zinc-700
                          rounded-full"
                      />


                      <span>

                        Private

                      </span>


                      <span
                        className="w-1
                          h-1
                          bg-zinc-700
                          rounded-full"
                      />


                      <span>

                        AI Powered

                      </span>

                    </div>

                  </div>

                </div>

              </div>


              {/* BOTTOM TEXT */}

              <p
                className="text-center
                  text-zinc-700
                  text-xs
                  mt-6"
              >

                Your smarter fitness journey starts here.

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}


export default Register
