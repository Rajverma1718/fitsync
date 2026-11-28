// ============================================================
// FitSync - Personalized Recommendation Engine
// ============================================================
// Purpose:
// Generate personalized recommendations from the unified
// personalization feature set.
//
// Recommendation Categories:
// 1. Workout
// 2. Nutrition
// 3. Hydration
// 4. Sleep / Recovery
// 5. Daily Steps
// 6. Daily Action
//
// IMPORTANT:
// Recommendations are generated only from the feature set
// belonging to the currently authenticated user.
// ============================================================


// ============================================================
// SAFE NUMBER
// ============================================================

const toNumber = (
  value,
  fallback = 0
) => {

  const number =
    Number(value)

  return Number.isFinite(number)
    ? number
    : fallback
}


// ============================================================
// CLAMP
// ============================================================

const clamp = (
  value,
  min = 0,
  max = 100
) => {

  return Math.min(
    max,
    Math.max(
      min,
      toNumber(value)
    )
  )
}


// ============================================================
// ROUND
// ============================================================

const round = (
  value,
  decimals = 1
) => {

  const factor =
    Math.pow(
      10,
      decimals
    )

  return (
    Math.round(
      toNumber(value) *
      factor
    ) / factor
  )
}


// ============================================================
// PRIORITY LABEL
// ============================================================

const getPriorityLabel = (
  score
) => {

  const value =
    toNumber(score)

  if (value >= 75) {
    return "High"
  }

  if (value >= 50) {
    return "Medium"
  }

  return "Low"
}


// ============================================================
// GOAL NORMALIZATION
// ============================================================

const normalizeGoal = (
  goal
) => {

  const value =
    String(
      goal || ""
    )
      .trim()
      .toLowerCase()


  if (
    value.includes("weight") &&
    (
      value.includes("loss") ||
      value.includes("lose") ||
      value.includes("reduce")
    )
  ) {

    return "weight_loss"
  }


  if (
    value.includes("weight") &&
    (
      value.includes("gain") ||
      value.includes("increase")
    )
  ) {

    return "weight_gain"
  }


  if (
    value.includes("muscle") ||
    value.includes("strength")
  ) {

    return "muscle_gain"
  }


  if (
    value.includes("fitness") ||
    value.includes("fit")
  ) {

    return "fitness"
  }


  if (
    value.includes("maintenance") ||
    value.includes("maintain")
  ) {

    return "maintenance"
  }


  return "general"
}


// ============================================================
// BMI PRIORITY
// ============================================================

const getBMIPriority = (
  bmiCategory
) => {

  switch (
    bmiCategory
  ) {

    case "Underweight":
      return 65

    case "Overweight":
      return 70

    case "Obese":
      return 80

    case "Normal":
      return 20

    default:
      return 30
  }
}


// ============================================================
// WORKOUT RECOMMENDATION
// ============================================================

const generateWorkoutRecommendation = (
  features
) => {

  const profile =
    features?.profile || {}

  const current =
    features?.current || {}

  const historical =
    features?.historical || {}

  const progress =
    features?.progress || {}


  const goal =
    normalizeGoal(
      profile.goal
    )


  const workoutsToday =
    toNumber(
      current.workouts
    )


  const workoutMinutesToday =
    toNumber(
      current.workoutMinutes
    )


  const workoutDays30 =
    toNumber(
      historical.workoutDays30
    )


  const consistency =
    clamp(
      toNumber(
        historical.workoutConsistency
      ) * 100
    )


  const bmiCategory =
    progress.bmiCategory ||
    "Unknown"


  let score = 0

  let title =
    "Stay Active Today"

  let message =
    "Add physical activity today to maintain your fitness routine."

  let action =
    "Complete a short workout or active movement session."


  // ----------------------------------------------------------
  // TODAY ACTIVITY
  // ----------------------------------------------------------

  if (
    workoutsToday === 0
  ) {

    score += 45

    title =
      "Workout Needed Today"

    message =
      "You have not recorded a workout today."

    action =
      "Try a 20–30 minute workout or brisk walking session."
  }


  // ----------------------------------------------------------
  // 30-DAY CONSISTENCY
  // ----------------------------------------------------------

  if (
    workoutDays30 < 3
  ) {

    score += 30

    title =
      "Build Workout Consistency"

    message =
      "Your recent workout frequency is low."

    action =
      "Start with manageable sessions and gradually build a regular routine."
  }


  else if (
    workoutDays30 >= 3 &&
    workoutDays30 < 8
  ) {

    score += 15

    if (
      workoutsToday === 0
    ) {

      title =
        "Keep Your Momentum"

      message =
        "Your recent activity shows some consistency, but no workout is logged today."

      action =
        "Complete a moderate workout today to maintain your progress."
    }
  }


  else {

    score += 5

    if (
      workoutsToday > 0
    ) {

      title =
        "Great Workout Consistency"

      message =
        "You are maintaining a regular workout pattern."

      action =
        "Continue your routine while allowing enough recovery."
    }
  }


  // ----------------------------------------------------------
  // GOAL
  // ----------------------------------------------------------

  if (
    goal === "weight_loss"
  ) {

    score += 10

    if (
      workoutsToday === 0
    ) {

      action =
        "Choose a moderate cardio or full-body session that you can perform consistently."
    }
  }


  else if (
    goal === "muscle_gain" ||
    goal === "weight_gain"
  ) {

    score += 10

    if (
      workoutsToday === 0
    ) {

      action =
        "Consider a resistance-training session focused on major muscle groups."
    }
  }


  else if (
    goal === "fitness"
  ) {

    score += 8
  }


  // ----------------------------------------------------------
  // BMI
  // ----------------------------------------------------------

  const bmiPriority =
    getBMIPriority(
      bmiCategory
    )


  score +=
    bmiPriority * 0.15


  if (
    (
      bmiCategory === "Overweight" ||
      bmiCategory === "Obese"
    ) &&
    goal === "weight_loss" &&
    workoutsToday === 0
  ) {

    score += 8

    action =
      "Choose a sustainable cardio or full-body workout and focus on consistency rather than excessive exercise."
  }


  if (
    bmiCategory === "Underweight" &&
    (
      goal === "muscle_gain" ||
      goal === "weight_gain"
    ) &&
    workoutsToday === 0
  ) {

    score += 8

    action =
      "Prioritize resistance training with adequate recovery and nutrition to support healthy muscle gain."
  }


  // ----------------------------------------------------------
  // LONG WORKOUT
  // ----------------------------------------------------------

  if (
    workoutMinutesToday >= 120
  ) {

    score =
      Math.max(
        0,
        score - 15
      )

    title =
      "Prioritize Recovery"

    message =
      "You have recorded a long workout session today."

    action =
      "Focus on hydration, nutrition, and recovery rather than adding excessive extra exercise."
  }


  score =
    clamp(score)


  return {

    id:
      "workout",

    category:
      "Workout",

    title,

    message,

    action,

    priority:
      getPriorityLabel(score),

    score:
      round(score),

    metrics: {

      workoutsToday,

      workoutMinutesToday,

      workoutDays30,

      workoutConsistency:
        round(
          consistency
        ),

      goal,

      bmiCategory,

      bmiPriority:
        round(
          bmiPriority
        )

    }

  }
}


// ============================================================
// NUTRITION RECOMMENDATION
// ============================================================

const generateNutritionRecommendation = (
  features
) => {

  const profile =
    features?.profile || {}

  const current =
    features?.current || {}

  const historical =
    features?.historical || {}

  const progress =
    features?.progress || {}


  const goal =
    normalizeGoal(
      profile.goal
    )


  const targetCalories =
    toNumber(
      profile.targetCalories
    )


  const caloriesConsumed =
    toNumber(
      current.caloriesConsumed
    )


  const averageCalories =
    toNumber(
      historical.averageCaloriesConsumed30
    )


  const protein =
    toNumber(
      current.protein
    )


  const meals =
    toNumber(
      current.meals
    )


  const calorieGap =
    targetCalories -
    caloriesConsumed


  const bmiCategory =
    progress.bmiCategory ||
    "Unknown"


  let score = 0

  let title =
    "Maintain Balanced Nutrition"

  let message =
    "Your nutrition data is currently close to your daily target."

  let action =
    "Continue choosing balanced meals with appropriate portions."


  // ----------------------------------------------------------
  // NO DATA
  // ----------------------------------------------------------

  if (
    meals === 0 &&
    caloriesConsumed === 0
  ) {

    score += 60

    title =
      "Log Your Nutrition"

    message =
      "No nutrition intake has been recorded today."

    action =
      "Record your meals so your daily nutrition can be personalized."
  }


  // ----------------------------------------------------------
  // LARGE GAP
  // ----------------------------------------------------------

  else if (
    targetCalories > 0 &&
    calorieGap >
      targetCalories * 0.25
  ) {

    score += 65


    if (
      goal === "weight_loss"
    ) {

      title =
        "Review Your Calorie Gap"

      message =
        `You are approximately ${Math.round(
          calorieGap
        )} calories below your daily target.`

      action =
        "Avoid creating an unnecessarily large calorie gap; choose a balanced intake that supports sustainable progress."

    }

    else {

      title =
        "Support Your Daily Intake"

      message =
        `You are approximately ${Math.round(
          calorieGap
        )} calories below your daily target.`

      action =
        "Consider a balanced meal or snack that supports your current fitness goal."
    }
  }


  // ----------------------------------------------------------
  // OVER TARGET
  // ----------------------------------------------------------

  else if (
    targetCalories > 0 &&
    caloriesConsumed >
      targetCalories * 1.20
  ) {

    score += 70

    title =
      "Review Today's Intake"

    message =
      `Your recorded intake is approximately ${Math.round(
        caloriesConsumed -
        targetCalories
      )} calories above your daily target.`

    action =
      "Prefer nutrient-dense foods and review portion sizes for your next meals."
  }


  // ----------------------------------------------------------
  // MODERATE GAP
  // ----------------------------------------------------------

  else if (
    targetCalories > 0 &&
    calorieGap >
      targetCalories * 0.10
  ) {

    score += 35

    title =
      "Stay Near Your Nutrition Target"

    message =
      `You are approximately ${Math.round(
        calorieGap
      )} calories below your target.`

    action =
      "Plan your next meal to keep your daily intake aligned with your goal."
  }


  // ----------------------------------------------------------
  // PROTEIN
  // ----------------------------------------------------------

  if (
    protein > 0 &&
    protein < 40
  ) {

    score += 15

    if (
      goal === "muscle_gain" ||
      goal === "weight_gain"
    ) {

      title =
        "Focus on Protein"

      message =
        "Your recorded protein intake is relatively low today."

      action =
        "Include a protein-rich food in your next meal."
    }
  }


  // ----------------------------------------------------------
  // MUSCLE / WEIGHT GAIN
  // ----------------------------------------------------------

  if (
    (
      goal === "muscle_gain" ||
      goal === "weight_gain"
    ) &&
    targetCalories > 0 &&
    caloriesConsumed <
      targetCalories * 0.80
  ) {

    score += 10

    title =
      "Support Your Muscle Gain"

    message =
      `Your current calorie intake is below the level planned for your ${String(
        profile.goal ||
        "fitness"
      ).toLowerCase()} goal.`

    action =
      "Choose a balanced meal containing protein, carbohydrates, and healthy fats to support recovery and muscle growth."
  }


  // ----------------------------------------------------------
  // BMI CONTEXT
  // ----------------------------------------------------------

  if (
    (
      bmiCategory === "Overweight" ||
      bmiCategory === "Obese"
    ) &&
    goal === "weight_loss"
  ) {

    score += 10

    action =
      "Prefer nutrient-dense foods, adequate protein, and controlled portions while maintaining a sustainable calorie deficit."
  }


  if (
    bmiCategory === "Underweight" &&
    (
      goal === "muscle_gain" ||
      goal === "weight_gain"
    )
  ) {

    score += 8

    action =
      "Include sufficient calorie-dense, nutrient-rich foods and protein to support healthy weight and muscle gain."
  }


  // ----------------------------------------------------------
  // MEAL TRACKING
  // ----------------------------------------------------------

  if (
    meals === 1
  ) {

    score += 10
  }


  // ----------------------------------------------------------
  // HISTORICAL PATTERN
  // ----------------------------------------------------------

  if (
    averageCalories > 0 &&
    targetCalories > 0
  ) {

    const difference =
      averageCalories -
      targetCalories


    if (
      Math.abs(
        difference
      ) >
      targetCalories * 0.20
    ) {

      score += 15

      if (
        difference > 0
      ) {

        message +=
          " Your recent average intake is also above your target."

      }
      else {

        message +=
          " Your recent average intake is also below your target."
      }
    }
  }


  if (
    goal === "weight_loss"
  ) {

    score += 5
  }


  else if (
    goal === "muscle_gain" ||
    goal === "weight_gain"
  ) {

    score += 8
  }


  score =
    clamp(score)


  return {

    id:
      "nutrition",

    category:
      "Nutrition",

    title,

    message,

    action,

    priority:
      getPriorityLabel(score),

    score:
      round(score),

    metrics: {

      targetCalories,

      caloriesConsumed,

      calorieGap:
        round(
          calorieGap
        ),

      meals,

      protein,

      averageCalories30:
        round(
          averageCalories
        ),

      goal,

      bmiCategory

    }

  }
}


// ============================================================
// HYDRATION RECOMMENDATION
// ============================================================

const generateHydrationRecommendation = (
  features
) => {

  const profile =
    features?.profile || {}

  const current =
    features?.current || {}

  const historical =
    features?.historical || {}


  const targetWater =
    toNumber(
      profile.targetWater
    )


  const waterToday =
    toNumber(
      current.water
    )


  const hydrationRate =
    targetWater > 0
      ? waterToday /
        targetWater
      : 0


  const averageWater =
    toNumber(
      historical.averageWater30
    )


  let score = 0

  let title =
    "Stay Hydrated"

  let message =
    "Keep monitoring your water intake throughout the day."

  let action =
    "Continue drinking water regularly."


  if (
    waterToday <= 0
  ) {

    score += 70

    title =
      "Start Hydrating"

    message =
      "No water intake has been recorded today."

    action =
      "Start tracking your water intake and drink water regularly."
  }


  else if (
    hydrationRate < 0.50
  ) {

    score += 80

    title =
      "Hydration Needs Attention"

    message =
      `You have reached approximately ${Math.round(
        hydrationRate * 100
      )}% of your water target.`

    action =
      "Increase water intake gradually throughout the remaining day."
  }


  else if (
    hydrationRate < 0.75
  ) {

    score += 55

    title =
      "Increase Water Intake"

    message =
      `You have reached approximately ${Math.round(
        hydrationRate * 100
      )}% of your water target.`

    action =
      "Continue drinking water at regular intervals."
  }


  else if (
    hydrationRate < 1
  ) {

    score += 30

    title =
      "Complete Your Water Target"

    message =
      "Your water intake is close to today's target."

    action =
      "Continue hydrating to reach your daily target."
  }


  else {

    score += 10

    title =
      "Hydration Target Reached"

    message =
      "You have reached your current daily water target."

    action =
      "Maintain regular hydration according to your routine."
  }


  if (
    targetWater > 0 &&
    averageWater > 0 &&
    averageWater <
      targetWater * 0.75
  ) {

    score += 15

    message +=
      " Your recent average also suggests that hydration consistency can improve."
  }


  score =
    clamp(score)


  return {

    id:
      "hydration",

    category:
      "Hydration",

    title,

    message,

    action,

    priority:
      getPriorityLabel(score),

    score:
      round(score),

    metrics: {

      targetWater,

      waterToday,

      hydrationRate:
        round(
          hydrationRate * 100
        ),

      averageWater30:
        round(
          averageWater
        )

    }

  }
}


// ============================================================
// SLEEP / RECOVERY RECOMMENDATION
// ============================================================

const generateSleepRecommendation = (
  features
) => {

  const profile =
    features?.profile || {}

  const current =
    features?.current || {}

  const historical =
    features?.historical || {}


  const targetSleep =
    toNumber(
      profile.targetSleep
    )


  const sleepToday =
    toNumber(
      current.sleep
    )


  const sleepQuality =
    toNumber(
      current.sleepQuality
    )


  const averageSleep =
    toNumber(
      historical.averageSleep30
    )


  const sleepRate =
    targetSleep > 0
      ? sleepToday /
        targetSleep
      : 0


  let score = 0

  let title =
    "Maintain Good Recovery"

  let message =
    "Keep maintaining a consistent sleep and recovery routine."

  let action =
    "Aim for your planned sleep duration tonight."


  if (
    sleepToday <= 0
  ) {

    score += 65

    title =
      "Track Your Sleep"

    message =
      "No sleep record is available for today."

    action =
      "Record your sleep duration so recovery recommendations can be personalized."
  }


  else if (
    targetSleep > 0 &&
    sleepRate < 0.75
  ) {

    score += 80

    title =
      "Prioritize Sleep"

    message =
      `Your sleep duration is approximately ${round(
        sleepToday
      )} hours compared with your ${round(
        targetSleep
      )}-hour target.`

    action =
      "Prioritize recovery and aim for your target sleep duration tonight."
  }


  else if (
    targetSleep > 0 &&
    sleepRate < 1
  ) {

    score += 50

    title =
      "Improve Sleep Duration"

    message =
      `You are approximately ${round(
        targetSleep -
        sleepToday
      )} hours below your sleep target.`

    action =
      "Try to extend your sleep time and maintain a consistent bedtime."
  }


  else if (
    targetSleep <= 0 ||
    sleepRate <= 1.25
  ) {

    score += 15

    title =
      "Good Sleep Duration"

    message =
      "Your recorded sleep duration is within a reasonable range of your target."

    action =
      "Maintain a consistent sleep schedule for recovery."
  }


  else {

    score += 35

    title =
      "Review Your Sleep Duration"

    message =
      `You recorded approximately ${round(
        sleepToday
      )} hours of sleep, which is significantly above your ${round(
        targetSleep
      )}-hour target.`

    action =
      "Maintain a consistent sleep schedule and review whether excessive sleep is affecting your daily routine."
  }


  // ----------------------------------------------------------
  // QUALITY
  // ----------------------------------------------------------

  if (
    sleepQuality > 0 &&
    sleepQuality < 4
  ) {

    score += 20

    message +=
      " Sleep quality is also an area to monitor."

    action =
      "Reduce late-night distractions and maintain a relaxing pre-sleep routine."
  }


  // ----------------------------------------------------------
  // HISTORICAL
  // ----------------------------------------------------------

  if (
    targetSleep > 0 &&
    averageSleep > 0 &&
    averageSleep <
      targetSleep * 0.85
  ) {

    score += 15

    message +=
      " Your recent average sleep is below your target."
  }


  score =
    clamp(score)


  return {

    id:
      "sleep",

    category:
      "Sleep / Recovery",

    title,

    message,

    action,

    priority:
      getPriorityLabel(score),

    score:
      round(score),

    metrics: {

      targetSleep,

      sleepToday,

      sleepRate:
        round(
          sleepRate * 100
        ),

      sleepQuality,

      averageSleep30:
        round(
          averageSleep
        )

    }

  }
}


// ============================================================
// DAILY STEPS RECOMMENDATION
// ============================================================

const generateStepsRecommendation = (
  features
) => {

  const current =
    features?.current || {}

  const historical =
    features?.historical || {}

  const profile =
    features?.profile || {}


  const stepsToday =
    toNumber(
      current.steps
    )


  const stepGoal =
    toNumber(
      current.stepGoal,
      8000
    )


  const stepProgress =
    stepGoal > 0
      ? stepsToday /
        stepGoal
      : 0


  const stepsRemaining =
    Math.max(
      stepGoal -
      stepsToday,
      0
    )


  const averageSteps30 =
    toNumber(
      historical.averageSteps30
    )


  const averageStepGoal30 =
    toNumber(
      historical.averageStepGoal30,
      8000
    )


  const historicalRate =
    averageStepGoal30 > 0
      ? averageSteps30 /
        averageStepGoal30
      : 0


  const stepsTrackedDays =
    toNumber(
      historical.stepsTrackedDays
    )


  const goal =
    normalizeGoal(
      profile.goal
    )


  let score = 0

  let title =
    "Keep Moving"

  let message =
    "Keep building your daily movement habit."

  let action =
    "Continue walking throughout the day and work toward your step goal."


  // ----------------------------------------------------------
  // NO STEP DATA
  // ----------------------------------------------------------

  if (
    stepsTrackedDays === 0 &&
    stepsToday <= 0
  ) {

    score += 60

    title =
      "Track Your Daily Steps"

    message =
      "No step record is available for today."

    action =
      "Enter today's steps so your activity level can be included in personalized recommendations."
  }


  // ----------------------------------------------------------
  // VERY LOW
  // ----------------------------------------------------------

  else if (
    stepProgress < 0.50
  ) {

    score += 80

    title =
      "Increase Daily Movement"

    message =
      `You have completed approximately ${Math.round(
        stepProgress * 100
      )}% of your ${stepGoal.toLocaleString()}-step goal.`

    action =
      `Try to add more walking throughout the day. You have ${stepsRemaining.toLocaleString()} steps remaining.`
  }


  // ----------------------------------------------------------
  // MODERATELY LOW
  // ----------------------------------------------------------

  else if (
    stepProgress < 0.75
  ) {

    score += 60

    title =
      "Keep Walking"

    message =
      `You have completed approximately ${Math.round(
        stepProgress * 100
      )}% of today's step goal.`

    action =
      `Add another walking session to work toward your remaining ${stepsRemaining.toLocaleString()} steps.`
  }


  // ----------------------------------------------------------
  // CLOSE TO GOAL
  // ----------------------------------------------------------

  else if (
    stepProgress < 1
  ) {

    score += 35

    title =
      "Finish Your Step Goal"

    message =
      "You are close to completing today's step goal."

    action =
      `A short walk can help you complete the remaining ${stepsRemaining.toLocaleString()} steps.`
  }


  // ----------------------------------------------------------
  // GOAL COMPLETE
  // ----------------------------------------------------------

  else {

    score += 10

    title =
      "Step Goal Completed"

    message =
      `You have reached your ${stepGoal.toLocaleString()}-step goal today.`

    action =
      "Keep your movement consistent while allowing enough recovery."
  }


  // ----------------------------------------------------------
  // HISTORICAL CONSISTENCY
  // ----------------------------------------------------------

  if (
    historicalRate > 0 &&
    historicalRate < 0.75
  ) {

    score += 15

    message +=
      " Your recent average step level is also below your usual goal."
  }


  // ----------------------------------------------------------
  // GOAL PERSONALIZATION
  // ----------------------------------------------------------

  if (
    goal === "weight_loss"
  ) {

    score += 8

    if (
      stepProgress < 1
    ) {

      action =
        `Increase daily walking gradually and work toward your ${stepGoal.toLocaleString()}-step goal to support your weight-loss routine.`
    }
  }


  else if (
    goal === "fitness"
  ) {

    score += 5
  }


  score =
    clamp(score)


  return {

    id:
      "steps",

    category:
      "Daily Steps",

    title,

    message,

    action,

    priority:
      getPriorityLabel(score),

    score:
      round(score),

    metrics: {

      stepsToday,

      stepGoal,

      stepProgress:
        round(
          stepProgress * 100
        ),

      stepsRemaining,

      averageSteps30:
        round(
          averageSteps30
        ),

      averageStepGoal30:
        round(
          averageStepGoal30
        ),

      historicalAchievementRate:
        round(
          historicalRate * 100
        ),

      stepsTrackedDays,

      goal

    }

  }
}


// ============================================================
// DAILY ACTION
// ============================================================

const generateDailyActionRecommendation = (
  features,
  categoryRecommendations
) => {

  const profile =
    features?.profile || {}

  const current =
    features?.current || {}

  const historical =
    features?.historical || {}

  const progress =
    features?.progress || {}


  // ----------------------------------------------------------
  // SORT CATEGORIES
  // ----------------------------------------------------------

  const sorted =
    [
      ...categoryRecommendations
    ].sort(
      (a, b) => {

        if (
          b.score !==
          a.score
        ) {

          return (
            b.score -
            a.score
          )
        }


        const priorityOrder = {

          nutrition: 5,

          sleep: 4,

          steps: 3,

          workout: 2,

          hydration: 1

        }


        return (
          (
            priorityOrder[b.id] ||
            0
          ) -
          (
            priorityOrder[a.id] ||
            0
          )
        )
      }
    )


  const highestPriority =
    sorted[0]


  let score =
    highestPriority
      ? highestPriority.score
      : 30


  let title =
    "Today's Personal Action"

  let message =
    "Focus on one small action that improves your health today."

  let action =
    "Complete one healthy action and continue tracking your progress."


  // ----------------------------------------------------------
  // STEPS
  // ----------------------------------------------------------

  if (
    highestPriority?.id ===
    "steps"
  ) {

    title =
      "Today's Action: Move"

    message =
      "Daily movement is currently one of your highest-priority areas."


    if (
      toNumber(
        current.steps
      ) <
      toNumber(
        current.stepGoal,
        8000
      )
    ) {

      action =
        `Complete a walking session and work toward your remaining ${Math.max(
          toNumber(
            current.stepGoal,
            8000
          ) -
          toNumber(
            current.steps
          ),
          0
        ).toLocaleString()} steps.`
    }


    else {

      action =
        "Maintain your daily movement routine and avoid unnecessary overexertion."
    }
  }


  // ----------------------------------------------------------
  // HYDRATION
  // ----------------------------------------------------------

  else if (
    highestPriority?.id ===
    "hydration"
  ) {

    title =
      "Today's Action: Hydrate"

    message =
      "Hydration is currently one of your highest-priority areas."

    if (
      toNumber(
        current.water
      ) <= 0
    ) {

      action =
        "Start tracking your water intake and drink water regularly."
    }

    else {

      action =
        "Continue drinking water at regular intervals to reach your daily hydration target."
    }
  }


  // ----------------------------------------------------------
  // SLEEP
  // ----------------------------------------------------------

  else if (
    highestPriority?.id ===
    "sleep"
  ) {

    title =
      "Today's Action: Recover"

    message =
      "Recovery is currently one of your highest-priority areas."

    if (
      toNumber(
        current.sleep
      ) <
      toNumber(
        profile.targetSleep
      )
    ) {

      action =
        "Prioritize a consistent bedtime and aim to reach your planned sleep duration."
    }

    else {

      action =
        "Maintain a consistent sleep schedule and allow enough recovery between demanding activities."
    }
  }


  // ----------------------------------------------------------
  // NUTRITION
  // ----------------------------------------------------------

  else if (
    highestPriority?.id ===
    "nutrition"
  ) {

    title =
      "Today's Action: Improve Nutrition"

    message =
      "Your nutrition pattern needs attention today."


    const caloriesConsumed =
      toNumber(
        current.caloriesConsumed
      )


    const targetCalories =
      toNumber(
        profile.targetCalories
      )


    const protein =
      toNumber(
        current.protein
      )


    const goal =
      normalizeGoal(
        profile.goal
      )


    if (
      targetCalories > 0 &&
      caloriesConsumed <
        targetCalories * 0.75
    ) {

      if (
        goal === "weight_loss"
      ) {

        action =
          "Review your calorie gap and choose a balanced intake that supports sustainable progress."
      }

      else {

        action =
          "Plan a balanced meal that helps you move closer to your daily calorie target."
      }
    }


    else if (
      protein > 0 &&
      protein < 40
    ) {

      action =
        "Include a protein-rich food in your next meal to better support your fitness goal."
    }


    else {

      action =
        "Choose your next meal to support your current fitness goal and maintain balanced nutrition."
    }
  }


  // ----------------------------------------------------------
  // WORKOUT
  // ----------------------------------------------------------

  else if (
    highestPriority?.id ===
    "workout"
  ) {

    title =
      "Today's Action: Move"

    message =
      "Physical activity is currently one of your highest-priority areas."


    if (
      toNumber(
        current.workouts
      ) === 0
    ) {

      const goal =
        normalizeGoal(
          profile.goal
        )


      if (
        goal === "muscle_gain" ||
        goal === "weight_gain"
      ) {

        action =
          "Complete a manageable resistance-training session focused on major muscle groups."
      }


      else if (
        goal === "weight_loss"
      ) {

        action =
          "Complete a moderate cardio or full-body session that you can perform consistently."
      }


      else {

        action =
          "Complete a short workout or active movement session today."
      }

    }

    else {

      action =
        "Continue your workout routine while allowing enough recovery between sessions."
    }
  }


  // ----------------------------------------------------------
  // COMPLEMENTARY CONSISTENCY
  // ----------------------------------------------------------

  const consistency =
    toNumber(
      historical.workoutConsistency
    )


  if (
    consistency >= 0.7 &&
    highestPriority?.id !==
      "workout"
  ) {

    action +=
      " Keep your current workout consistency."
  }


  // ----------------------------------------------------------
  // WEIGHT CONTEXT
  // ----------------------------------------------------------

  if (
    progress.weightChange !==
    0
  ) {

    const change =
      round(
        Math.abs(
          progress.weightChange
        )
      )


    if (
      change > 0
    ) {

      message +=
        ` Your recorded weight has changed by approximately ${change} kg over the available history.`
    }
  }


  // ----------------------------------------------------------
  // GOAL CONTEXT
  // ----------------------------------------------------------

  const goal =
    normalizeGoal(
      profile.goal
    )


  if (
    goal !== "general"
  ) {

    message +=
      ` This action is aligned with your ${String(
        profile.goal ||
        ""
      ).toLowerCase()} goal.`
  }


  score =
    clamp(score)


  return {

    id:
      "daily_action",

    category:
      "Daily Action",

    title,

    message,

    action,

    priority:
      getPriorityLabel(score),

    score:
      round(score),

    metrics: {

      goal,

      weightChange:
        round(
          progress.weightChange
        ),

      workoutConsistency:
        round(
          consistency * 100
        ),

      highestPriorityCategory:
        highestPriority?.category ||
        null,

      highestPriorityScore:
        highestPriority?.score ||
        0

    }

  }
}


// ============================================================
// SORT RECOMMENDATIONS
// ============================================================

const sortRecommendations = (
  recommendations
) => {

  return [
    ...recommendations
  ].sort(
    (a, b) => {

      if (
        b.score !==
        a.score
      ) {

        return (
          b.score -
          a.score
        )
      }


      const priorityOrder = {

        High: 3,

        Medium: 2,

        Low: 1

      }


      return (
        (
          priorityOrder[
            b.priority
          ] || 0
        ) -
        (
          priorityOrder[
            a.priority
          ] || 0
        )
      )
    }
  )
}


// ============================================================
// GENERATE ALL RECOMMENDATIONS
// ============================================================

export const generateRecommendations = (
  features
) => {

  try {

    // --------------------------------------------------------
    // VALIDATION
    // --------------------------------------------------------

    if (
      !features ||
      typeof features !==
        "object"
    ) {

      return {

        success:
          false,

        recommendations:
          [],

        error:
          "Personalization features are required."

      }
    }


    // --------------------------------------------------------
    // CATEGORY RECOMMENDATIONS
    // --------------------------------------------------------

    const workout =
      generateWorkoutRecommendation(
        features
      )


    const nutrition =
      generateNutritionRecommendation(
        features
      )


    const hydration =
      generateHydrationRecommendation(
        features
      )


    const sleep =
      generateSleepRecommendation(
        features
      )


    const steps =
      generateStepsRecommendation(
        features
      )


    const categoryRecommendations = [

      workout,

      nutrition,

      hydration,

      sleep,

      steps

    ]


    // --------------------------------------------------------
    // DAILY ACTION
    // --------------------------------------------------------

    const dailyAction =
      generateDailyActionRecommendation(
        features,
        categoryRecommendations
      )


    // --------------------------------------------------------
    // FINAL LIST
    // --------------------------------------------------------

    const recommendations =
      sortRecommendations(
        [
          ...categoryRecommendations,
          dailyAction
        ]
      )


    // --------------------------------------------------------
    // TOP PRIORITY
    // --------------------------------------------------------

    const topRecommendation =
      recommendations.length > 0
        ? recommendations[0]
        : null


    // --------------------------------------------------------
    // SUMMARY
    // --------------------------------------------------------

    const highPriorityCount =
      recommendations.filter(
        (item) =>
          item.priority ===
          "High"
      ).length


    const mediumPriorityCount =
      recommendations.filter(
        (item) =>
          item.priority ===
          "Medium"
      ).length


    const lowPriorityCount =
      recommendations.filter(
        (item) =>
          item.priority ===
          "Low"
      ).length


    return {

      success:
        true,

      recommendations,

      topRecommendation,

      summary: {

        total:
          recommendations.length,

        highPriority:
          highPriorityCount,

        mediumPriority:
          mediumPriorityCount,

        lowPriority:
          lowPriorityCount

      }

    }

  }


  catch (error) {

    console.error(
      "Recommendation Engine Error:",
      error
    )


    return {

      success:
        false,

      recommendations:
        [],

      topRecommendation:
        null,

      summary: {

        total: 0,

        highPriority: 0,

        mediumPriority: 0,

        lowPriority: 0

      },

      error:
        error?.message ||
        "Unable to generate recommendations."

    }
  }
}


// ============================================================
// BUILD FEATURES + GENERATE RECOMMENDATIONS
// ============================================================

export const buildRecommendations = async (
  buildPersonalizationFeatures
) => {

  try {

    if (
      typeof buildPersonalizationFeatures !==
      "function"
    ) {

      return {

        success:
          false,

        recommendations:
          [],

        error:
          "Feature builder function is required."

      }
    }


    const featureResult =
      await buildPersonalizationFeatures()


    if (
      !featureResult?.success
    ) {

      return {

        success:
          false,

        recommendations:
          [],

        error:
          featureResult?.error ||
          "Unable to build personalization features."

      }
    }


    const recommendationResult =
      generateRecommendations(
        featureResult.features
      )


    return {

      ...recommendationResult,

      features:
        featureResult.features

    }

  }


  catch (error) {

    console.error(
      "Build Recommendations Error:",
      error
    )


    return {

      success:
        false,

      recommendations:
        [],

      topRecommendation:
        null,

      features:
        null,

      error:
        error?.message ||
        "Unable to build recommendations."

    }
  }
}


// ============================================================
// GET RECOMMENDATIONS BY CATEGORY
// ============================================================

export const getRecommendationsByCategory = (
  recommendations,
  category
) => {

  if (
    !Array.isArray(
      recommendations
    )
  ) {

    return []
  }


  return recommendations.filter(
    (item) =>
      item.category ===
      category
  )
}


// ============================================================
// GET TOP RECOMMENDATIONS
// ============================================================

export const getTopRecommendations = (
  recommendations,
  limit = 3
) => {

  if (
    !Array.isArray(
      recommendations
    )
  ) {

    return []
  }


  const safeLimit =
    Math.max(
      1,
      Math.floor(
        toNumber(
          limit,
          3
        )
      )
    )


  return sortRecommendations(
    recommendations
  ).slice(
    0,
    safeLimit
  )
}


// ============================================================
// DEFAULT EXPORT
// ============================================================

export default generateRecommendations