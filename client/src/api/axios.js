import axios from "axios"

const API = axios.create({

  baseURL: "http://localhost:5000/api"
})

// ADD TOKEN AUTOMATICALLY
API.interceptors.request.use((req) => {

  const token = localStorage.getItem("token")

  if (token) {

    req.headers.Authorization =
      `Bearer ${token}`
  }

  return req
})

// Expired or invalid JWTs used to leave the app on protected screens and
// repeatedly produce 401 errors. Clear only the stale session and let the
// protected-route guard return the user to sign in.
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      localStorage.removeItem("isLoggedIn")
      if (!window.location.pathname.startsWith("/login")) {
        window.location.assign("/login")
      }
    }
    return Promise.reject(error)
  }
)

export default API
