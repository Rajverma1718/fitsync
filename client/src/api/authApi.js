import API from "./axios"

// =========================
// REGISTER USER
// =========================
export const registerUser = async (userData) => {

  const response = await API.post(
    "/auth/register",
    userData
  )

  return response.data
}


// =========================
// LOGIN USER
// =========================
export const loginUser = async (userData) => {

  const response = await API.post(
    "/auth/login",
    userData
  )

  return response.data
}


// =========================
// GET CURRENT USER PROFILE
// =========================
export const getProfile = async () => {

  const response = await API.get(
    "/auth/profile"
  )

  return response.data
}


// =========================
// UPDATE USER PROFILE
// =========================
export const updateProfile = async (profileData) => {

  const response = await API.put(
    "/auth/profile",
    profileData
  )

  return response.data
}