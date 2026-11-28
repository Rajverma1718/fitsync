import API from "./axios"

// GET TOKEN
const getToken = () => {

  return localStorage.getItem(
    "token"
  )
}

// ADD NUTRITION
export const addNutrition =
  async (nutritionData) => {

    const response =
      await API.post(

        "/nutrition",

        nutritionData,

        {
          headers: {

            Authorization:
              `Bearer ${getToken()}`
          }
        }
      )

    return response.data
  }

// GET NUTRITION
export const getNutrition =
  async () => {

    const response =
      await API.get(

        "/nutrition",

        {
          headers: {

            Authorization:
              `Bearer ${getToken()}`
          }
        }
      )

    return response.data
  }

// DELETE NUTRITION
export const deleteNutrition =
  async (id) => {

    const response =
      await API.delete(

        `/nutrition/${id}`,

        {
          headers: {

            Authorization:
              `Bearer ${getToken()}`
          }
        }
      )

    return response.data
  }