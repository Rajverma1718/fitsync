import API from "./axios"

// AI CHAT
export const sendMessage = async (message) => {

  const response = await API.post(

    "/ai/chat",

    { message }
  )

  return response.data
}