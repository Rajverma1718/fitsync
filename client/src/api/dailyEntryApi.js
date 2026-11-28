import API from "./axios"

export const saveDailyEntry = async (entry) => (await API.post("/daily-entry", entry)).data
export const getTodaySummary = async () => (await API.get("/daily-entry/today")).data
