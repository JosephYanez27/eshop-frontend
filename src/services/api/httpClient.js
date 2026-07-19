import axios from 'axios'

// Cliente central para consumir los microservicios de C#.
// La URL base se define en .env (VITE_API_BASE_URL).
const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      '[API Error]',
      error.response?.status,
      error.response?.data ?? error.message
    )
    return Promise.reject(error)
  }
)

export default httpClient
