import axios from "./axios"

export const getActivityPrediction = async () => {
  const response = await axios.get(
    "/ml/activity-prediction"
  )

  return response.data
}