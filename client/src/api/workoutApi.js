import API from "./axios"

// ADD WORKOUT
export const addWorkout = async (workoutData) => {

  const response = await API.post(
    "/workouts",
    workoutData
  )

  return response.data
}

// GET WORKOUTS
export const getWorkouts = async () => {

  const response = await API.get(
    "/workouts"
  )

  return response.data
}

// DELETE WORKOUT
export const deleteWorkout = async (id) => {

  const response = await API.delete(
    `/workouts/${id}`
  )

  return response.data
}