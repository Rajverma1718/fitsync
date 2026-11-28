import API from "./axios"

// ADD SLEEP
export const addSleep = async (sleepData) => {

  const response = await API.post(
    "/sleep",
    sleepData
  )

  return response.data
}

// GET SLEEP
export const getSleep = async () => {

  const response = await API.get(
    "/sleep"
  )

  return response.data
}

// DELETE SLEEP
export const deleteSleep = async (id) => {

  const response = await API.delete(
    `/sleep/${id}`
  )

  return response.data
}