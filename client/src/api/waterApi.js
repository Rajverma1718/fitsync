import API from "./axios"

// ADD WATER
export const addWater = async (waterData) => {

  const response = await API.post(
    "/water",
    waterData
  )

  return response.data
}

// GET WATER
export const getWater = async () => {

  const response = await API.get(
    "/water"
  )

  return response.data
}

// DELETE WATER
export const deleteWater = async (id) => {

  const response = await API.delete(
    `/water/${id}`
  )

  return response.data
}   