import API from "./axios"

// ADD BMI
export const addBMI = async (bmiData) => {

  const response = await API.post(
    "/bmi",
    bmiData
  )

  return response.data
}

// GET BMI
export const getBMI = async () => {

  const response = await API.get(
    "/bmi"
  )

  return response.data
}

// DELETE BMI
export const deleteBMI = async (id) => {

  const response = await API.delete(
    `/bmi/${id}`
  )

  return response.data
}