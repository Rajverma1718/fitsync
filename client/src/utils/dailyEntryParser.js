const findNumber = (text, expression) => {
  const match = text.match(expression)
  return match ? Number(match[1]) : null
}

export const parseDailyEntry = (input) => {
  const text = String(input || "").toLowerCase()
  const stepsMatch = text.match(/(?:walked\s*)?(\d[\d,]*)\s*(?:steps?|step)/)
  const walkedMatch = text.match(/\bwalked\s+(\d[\d,]*)\b/)
  const steps = stepsMatch ? Number(stepsMatch[1].replaceAll(",", "")) : walkedMatch ? Number(walkedMatch[1].replaceAll(",", "")) : null
  const water = findNumber(text, /(\d+(?:\.\d+)?)\s*(?:l|lit(?:re|er)s?)\s*(?:of\s*)?(?:water|hydration)?/) ?? findNumber(text, /(?:water|hydration)[^\d]*(\d+(?:\.\d+)?)/)
  const sleepHours = findNumber(text, /(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|h)\s*(?:of\s*)?sleep/)
  const sleepRange = text.match(/sleep\s+(\d{1,2}):(\d{2})\s*(am|pm)?\s*(?:to|-)\s*(\d{1,2}):(\d{2})\s*(am|pm)?/)
  const sleepRangeData = sleepRange ? (() => {
    const [, startHour, startMinute, startPeriod, endHour, endMinute, endPeriod] = sleepRange
    const toMinutes = (hour, minute, period) => { let value = Number(hour) % 12; if (period === "pm") value += 12; return value * 60 + Number(minute) }
    const toTime = (hour, minute, period) => `${String(Math.floor(toMinutes(hour, minute, period) / 60)).padStart(2, "0")}:${String(Number(minute)).padStart(2, "0")}`
    let total = toMinutes(endHour, endMinute, endPeriod) - toMinutes(startHour, startMinute, startPeriod)
    if (total <= 0) total += 24 * 60
    return { hours: Math.round((total / 60) * 10) / 10, startTime: toTime(startHour, startMinute, startPeriod), endTime: toTime(endHour, endMinute, endPeriod) }
  })() : null
  const workoutDuration = findNumber(text, /(\d+(?:\.\d+)?)\s*(?:minutes?|mins?|m)\s*(?:of\s*)?(?:workout|exercise|run|walk|yoga|gym|cycling|training)/) ?? findNumber(text, /(\d+(?:\.\d+)?)\s*(?:minutes?|mins?)\b/)
  const burned = findNumber(text, /(?:burned|burnt)\s*(\d+(?:\.\d+)?)\s*(?:k?cal|calories?)/)
  const mealCalories = findNumber(text, /(\d+(?:\.\d+)?)\s*(?:k?cal|calories?)\s*(?:meal|food|breakfast|lunch|dinner|snack)/)
  const calorieMatches = [...text.matchAll(/(\d+(?:\.\d+)?)\s*(?:k?cal|calories?)/g)]
  const anyCalories = calorieMatches.length ? Number(calorieMatches[calorieMatches.length - 1][1]) : null
  const protein = findNumber(text, /(\d+(?:\.\d+)?)\s*(?:g|gram|grams)\s*(?:of\s*)?protein/)
  const workoutName = (text.match(/workout\s*:\s*([a-z ]{3,30}?)(?:,|\n|$)/)?.[1] || text.match(/(?:workout|exercise|did|completed)\s+(?:a\s+)?([a-z ]{3,30})/)?.[1] || "Workout").trim()
  const mealName = (text.match(/(?:ate|had|meal|protein)\s+(?:of\s+)?([a-z ]{3,30})/)?.[1] || (/(?:egg\s+rice|rice\s+egg)/.test(text) ? "Egg rice" : "Meal")).trim()
  const hasWalking = /\bwalk(?:ed|ing)?\b/.test(text)
  const hasWorkout = /\b(?:workout|exercise|yoga|run|gym|cycling|training|walking)\b/.test(text)
  const hasFood = /\b(?:ate|had|egg|rice|chicken|banana|oats|salad|dal|roti)\b/.test(text)
  return {
    workout: (workoutDuration && hasWorkout) || burned || hasWalking ? { workoutName: hasWalking && !workoutDuration && !burned ? "Walking" : workoutName.replace(/\b(?:for|and|burned)\b.*$/, "").trim() || "Workout", duration: workoutDuration || 0, caloriesBurned: burned || 0, category: "General", intensity: "Medium" } : null,
    nutrition: mealCalories || protein || hasFood ? { mealName: mealName.replace(/\b(?:and|with)\b.*$/, "").trim() || "Meal", calories: mealCalories || (hasFood ? anyCalories || 0 : 0), protein: protein || 0, carbs: 0, fats: 0, category: "Breakfast" } : null,
    water: water ? { amount: water } : null,
    sleep: sleepHours || sleepRangeData ? { hours: sleepHours || sleepRangeData.hours, quality: "Good", startTime: sleepRangeData?.startTime || "", endTime: sleepRangeData?.endTime || "" } : null,
    steps: Number.isFinite(steps) ? { steps, goal: 8000 } : null
  }
}
