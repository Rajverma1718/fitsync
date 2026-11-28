import axios from "./axios"


// ============================================================
// ADD / UPDATE DAILY STEPS
// ============================================================

export const addSteps = async (
  stepsData
) => {

  const response =
    await axios.post(
      "/steps",
      stepsData
    )

  return response.data
}


// ============================================================
// GET ALL STEPS
// ============================================================

export const getSteps = async () => {

  const response =
    await axios.get(
      "/steps"
    )

  return response.data
}


// ============================================================
// GET TODAY'S STEPS
// ============================================================

export const getTodaySteps =
  async () => {

    const response =
      await axios.get(
        "/steps/today"
      )

    return response.data
  }


// ============================================================
// UPDATE STEPS
// ============================================================

export const updateSteps = async (
  id,
  stepsData
) => {

  const response =
    await axios.put(
      `/steps/${id}`,
      stepsData
    )

  return response.data
}


// ============================================================
// DELETE STEPS
// ============================================================

export const deleteSteps = async (
  id
) => {

  const response =
    await axios.delete(
      `/steps/${id}`
    )

  return response.data
}