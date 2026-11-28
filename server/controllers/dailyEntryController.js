const Workout = require("../models/Workout")
const Nutrition = require("../models/Nutrition")
const Sleep = require("../models/Sleep")
const Water = require("../models/Water")
const Steps = require("../models/Steps")
const User = require("../models/User")

const toNumber = (value, name, min = 0) => {
  const number = Number(value)
  if (!Number.isFinite(number) || number < min) throw new Error(`${name} must be a valid number.`)
  return number
}

const dayBounds = (value) => {
  const date = value ? new Date(value) : new Date()
  if (Number.isNaN(date.getTime())) throw new Error("Please provide a valid date.")
  const start = new Date(date); start.setHours(0, 0, 0, 0)
  const end = new Date(date); end.setHours(23, 59, 59, 999)
  return { date: start, end }
}

const saveDailyEntry = async (req, res) => {
  try {
    const { date, workout, nutrition, water, sleep, steps } = req.body || {}
    if (![workout, nutrition, water, sleep, steps].some(Boolean)) {
      return res.status(400).json({ success: false, message: "Add at least one daily entry." })
    }
    const { date: recordDate, end } = dayBounds(date)
    const user = req.user.toString()
    const saved = {}

    if (workout) {
      if (!String(workout.workoutName || "").trim()) throw new Error("Workout name is required.")
      const caloriesBurned = toNumber(workout.caloriesBurned, "Workout calories")
      const existing = await Workout.findOne({ user, source: "smartDailyEntry", date: { $gte: recordDate, $lte: end } })
      if (existing) {
        const oldCalories = Number(existing.caloriesBurned || 0)
        Object.assign(existing, { workoutName: workout.workoutName.trim(), duration: toNumber(workout.duration, "Workout duration"), caloriesBurned, category: workout.category || "Strength", intensity: workout.intensity || "Medium", date: recordDate })
        saved.workout = await existing.save()
        await User.findByIdAndUpdate(user, { $inc: { totalCalories: caloriesBurned - oldCalories } })
      } else {
        saved.workout = await Workout.create({ user, workoutName: workout.workoutName.trim(), duration: toNumber(workout.duration, "Workout duration"), caloriesBurned, category: workout.category || "Strength", intensity: workout.intensity || "Medium", source: "smartDailyEntry", date: recordDate })
        await User.findByIdAndUpdate(user, { $inc: { totalWorkouts: 1, totalCalories: caloriesBurned } })
      }
    }
    if (nutrition) {
      if (!String(nutrition.mealName || "").trim()) throw new Error("Meal name is required.")
      const mealTypes = ["Breakfast", "Lunch", "Dinner"]
      const category = mealTypes.includes(nutrition.category) ? nutrition.category : "Extra"
      const nutritionData = { mealName: nutrition.mealName.trim(), calories: toNumber(nutrition.calories, "Meal calories"), protein: toNumber(nutrition.protein ?? 0, "Protein"), carbs: toNumber(nutrition.carbs ?? 0, "Carbs"), fats: toNumber(nutrition.fats ?? 0, "Fats"), category, date: recordDate }
      // Main meals are one editable record per day. Extra food is intentionally
      // appended so a user can log multiple snacks/extra items in one day.
      const existing = category === "Extra" ? null : await Nutrition.findOne({ user, source: "smartDailyEntry", category, date: { $gte: recordDate, $lte: end } })
      saved.nutrition = existing ? await Object.assign(existing, nutritionData).save() : await Nutrition.create({ user, source: "smartDailyEntry", ...nutritionData })
    }
    if (water) {
      const waterData = { amount: toNumber(water.amount, "Water amount", 0.01), date: recordDate }
      const existing = await Water.findOne({ user, source: "smartDailyEntry", date: { $gte: recordDate, $lte: end } })
      saved.water = existing ? await Object.assign(existing, waterData).save() : await Water.create({ user, source: "smartDailyEntry", ...waterData })
    }
    if (sleep) {
      const sleepData = { hours: toNumber(sleep.hours, "Sleep hours", 0.1), quality: sleep.quality || "Good", startTime: String(sleep.startTime || ""), endTime: String(sleep.endTime || ""), date: recordDate }
      const existing = await Sleep.findOne({ user, source: "smartDailyEntry", date: { $gte: recordDate, $lte: end } })
      saved.sleep = existing ? await Object.assign(existing, sleepData).save() : await Sleep.create({ user, source: "smartDailyEntry", ...sleepData })
    }
    if (steps) {
      const stepCount = toNumber(steps.steps, "Steps")
      saved.steps = await Steps.findOneAndUpdate({ user, date: { $gte: recordDate, $lte: end } }, { steps: stepCount, goal: toNumber(steps.goal ?? 8000, "Step goal", 1), date: recordDate }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true })
    }
    return res.status(201).json({ success: true, message: "Daily entry saved.", entries: saved })
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || "Unable to save daily entry." })
  }
}

const getTodaySummary = async (req, res) => {
  try {
    const { date, end } = dayBounds(req.query.date)
    const user = req.user
    const filter = { user, date: { $gte: date, $lte: end } }
    const [workouts, nutrition, water, sleep, steps] = await Promise.all([Workout.find(filter), Nutrition.find(filter), Water.find(filter), Sleep.find(filter), Steps.findOne(filter)])
    return res.json({ success: true, summary: { workouts: workouts.length, calories: workouts.reduce((n, item) => n + Number(item.caloriesBurned || 0), 0), meals: nutrition.length, caloriesConsumed: nutrition.reduce((n, item) => n + Number(item.calories || 0), 0), water: water.reduce((n, item) => n + Number(item.amount || 0), 0), sleep: sleep.length ? Number(sleep[sleep.length - 1].hours || 0) : 0, steps: Number(steps?.steps || 0) } })
  } catch (error) { return res.status(400).json({ success: false, message: error.message }) }
}

module.exports = { saveDailyEntry, getTodaySummary }
