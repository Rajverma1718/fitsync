import { useMemo, useState } from "react"
import { Sparkles, Save, PlusCircle, CheckCircle2, AlertCircle } from "lucide-react"
import { parseDailyEntry } from "../utils/dailyEntryParser"
import { saveDailyEntry } from "../api/dailyEntryApi"
import { updateTodayData } from "../utils/dailyStorage"

const blank = { workout: null, nutrition: null, water: null, sleep: null, steps: null }
const fields = {
  workout: [["workoutName", "Workout"], ["duration", "Minutes", "number"], ["caloriesBurned", "Calories burned", "number"]],
  nutrition: [["category", "Meal type", "select"], ["mealName", "Meal"], ["calories", "Calories", "number"], ["protein", "Protein (g)", "number"], ["carbs", "Carbs (g)", "number"], ["fats", "Fats (g)", "number"]],
  water: [["amount", "Water (L)", "number"]], sleep: [["startTime", "Sleep start time", "time"], ["endTime", "Wake-up time", "time"], ["hours", "Sleep (hours)", "number"], ["quality", "Quality"]], steps: [["steps", "Steps", "number"], ["goal", "Step goal", "number"]]
}
const labels = { workout: "Workout", nutrition: "Nutrition", water: "Water", sleep: "Sleep", steps: "Steps" }
const makeDefault = (key) => ({ workout: { workoutName: "Workout", duration: 30, caloriesBurned: 0 }, nutrition: { category: "Breakfast", mealName: "Meal", calories: 0, protein: 0, carbs: 0, fats: 0 }, water: { amount: 1 }, sleep: { startTime: "", endTime: "", hours: 7, quality: "Good" }, steps: { steps: 0, goal: 8000 } })[key]
const fillInTemplate = `Water: [litres] L water
Sleep: sleep [start time] to [end time]
Steps: [number] steps
Workout: [activity], [minutes] minutes, burned [calories] calories
Nutrition: [food name], [protein] g protein, [calories] calories`
const sampleTemplate = `Water: 4 L water
Sleep: sleep 00:22 to 08:34 AM
Steps: 2400 steps
Workout: Walking, 30 minutes walking, burned 160 calories
Nutrition: Egg rice, 32 g protein, 500 calories`

export default function SmartDailyEntry() {
  const [sentence, setSentence] = useState("")
  const [entry, setEntry] = useState(blank)
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [status, setStatus] = useState("")
  const [saving, setSaving] = useState(false)
  const parsedCount = useMemo(() => Object.values(entry).filter(Boolean).length, [entry])
  const change = (key, field, value) => setEntry((current) => {
    const next = { ...current[key], [field]: value }
    if (key === "sleep" && (field === "startTime" || field === "endTime") && next.startTime && next.endTime) {
      const [startHour, startMinute] = next.startTime.split(":").map(Number)
      const [endHour, endMinute] = next.endTime.split(":").map(Number)
      let minutes = endHour * 60 + endMinute - (startHour * 60 + startMinute)
      if (minutes <= 0) minutes += 24 * 60
      next.hours = Math.round((minutes / 60) * 10) / 10
    }
    return { ...current, [key]: next }
  })
  const parse = () => { setEntry(parseDailyEntry(sentence)); setStatus("") }
  const save = async (onlyKey = null) => {
    if (onlyKey && !entry[onlyKey]) return setStatus(`Add ${labels[onlyKey]} before updating.`)
    if (!onlyKey && !parsedCount) return setStatus("Add or parse at least one item before saving.")
    try {
      setSaving(true); setStatus("")
      const payload = onlyKey ? { date, [onlyKey]: entry[onlyKey] } : { date, ...entry }
      const response = await saveDailyEntry(payload)
      const workout = entry.workout
      if (!onlyKey && date === new Date().toISOString().slice(0, 10)) updateTodayData({ workouts: workout ? 1 : 0, calories: Number(workout?.caloriesBurned || 0), caloriesBurned: Number(workout?.caloriesBurned || 0), meals: entry.nutrition ? 1 : 0, caloriesConsumed: Number(entry.nutrition?.calories || 0), protein: Number(entry.nutrition?.protein || 0), carbs: Number(entry.nutrition?.carbs || 0), fats: Number(entry.nutrition?.fats || 0), water: Number(entry.water?.amount || 0), sleep: Number(entry.sleep?.hours || 0) })
      setStatus(response.message || `${onlyKey ? labels[onlyKey] : "Daily entry"} updated successfully.`)
    } catch (error) {
      const message = error?.response?.status === 401 ? "Your sign-in session has expired. Please log in again." : error?.response?.data?.message || "Could not save your entry."
      setStatus(message)
    } finally { setSaving(false) }
  }
  return <div className="min-h-screen bg-black text-white px-5 pt-32 pb-16"><div className="max-w-5xl mx-auto">
    <div className="flex gap-4 items-start mb-8"><div className="p-4 rounded-2xl bg-green-500/10"><Sparkles className="text-green-400" size={34}/></div><div><h1 className="text-4xl font-black text-green-400">Smart Daily Entry</h1><p className="text-zinc-400 mt-2">Write your day naturally, review the result, correct anything, then save it securely.</p></div></div>
    <section className="rounded-3xl border border-green-500/20 bg-zinc-950 p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><label className="font-semibold">Describe your day</label><p className="text-sm text-zinc-500 mt-1">Use normal sentences or a fixed preset. Replace every value inside [brackets].</p></div><div className="flex gap-2"><button onClick={() => { setSentence(fillInTemplate); setStatus("") }} className="rounded-xl border border-green-500/50 px-3 py-2 text-sm text-green-300">Insert preset</button><button onClick={() => { setSentence(sampleTemplate); setStatus("") }} className="rounded-xl border border-zinc-700 px-3 py-2 text-sm text-zinc-300">View sample</button></div></div><textarea value={sentence} onChange={(e) => setSentence(e.target.value)} placeholder="Example: I walked 8200 steps, drank 2.5L water, slept 7.5 hours and did 30 minutes yoga burning 160 calories." className="mt-3 w-full min-h-44 rounded-2xl bg-zinc-900 border border-zinc-700 p-4 outline-none focus:border-green-400"/><div className="mt-4 flex flex-wrap gap-3"><button onClick={parse} className="rounded-xl bg-green-500 text-black font-bold px-5 py-3">Parse entry</button><button onClick={() => { setSentence(""); setEntry(blank); setStatus("") }} className="rounded-xl border border-zinc-700 px-5 py-3">Clear</button><label className="ml-auto flex items-center gap-2 text-sm text-zinc-300">Date <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-zinc-900 border border-zinc-700 rounded-lg p-2"/></label></div></section>
    <section className="mt-7"><div className="flex justify-between items-center mb-3"><div><h2 className="text-2xl font-bold">Review & correct</h2><p className="text-sm text-zinc-500 mt-1">Breakfast, Lunch and Dinner update separately on the same date. Extra food adds a new snack entry.</p></div><span className="text-sm text-zinc-400">{parsedCount} item{parsedCount === 1 ? "" : "s"} ready</span></div><div className="grid md:grid-cols-2 gap-4">{Object.keys(labels).map((key) => <div key={key} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">{entry[key] ? <><div className="flex justify-between items-center gap-3"><h3 className="text-green-400 font-bold">{labels[key]}</h3><div className="flex gap-3"><button disabled={saving} onClick={() => save(key)} className="text-sm text-green-300 disabled:opacity-50">Update</button><button onClick={() => setEntry((current) => ({...current, [key]: null}))} className="text-sm text-zinc-400">Remove</button></div></div><div className="mt-4 grid gap-3">{fields[key].map(([field, label, type]) => <label key={field} className="text-sm text-zinc-400">{label}{type === "select" ? <select value={entry[key][field] ?? "Breakfast"} onChange={(e) => change(key, field, e.target.value)} className="mt-1 w-full rounded-lg bg-zinc-900 border border-zinc-700 p-2 text-white"><option>Breakfast</option><option>Lunch</option><option>Dinner</option><option>Extra</option></select> : <input type={type || "text"} value={entry[key][field] ?? ""} onChange={(e) => change(key, field, e.target.value)} className="mt-1 w-full rounded-lg bg-zinc-900 border border-zinc-700 p-2 text-white"/>}</label>)}</div></> : <button onClick={() => setEntry((current) => ({...current, [key]: makeDefault(key)}))} className="w-full flex items-center justify-center gap-2 py-6 text-zinc-400 hover:text-green-400"><PlusCircle size={18}/> Add {labels[key]}</button>}</div>)}</div></section>
    {status && <div className={`mt-6 flex gap-2 rounded-xl p-4 ${status.startsWith("Saved") ? "bg-green-500/10 text-green-300" : "bg-amber-500/10 text-amber-200"}`}>{status.startsWith("Saved") ? <CheckCircle2/> : <AlertCircle/>}{status}</div>}
    <button disabled={saving} onClick={() => save()} className="mt-7 flex items-center gap-2 rounded-xl bg-green-500 disabled:opacity-60 text-black font-bold px-6 py-3"><Save size={19}/>{saving ? "Saving…" : "Save / update all entries"}</button>
  </div></div>
}
