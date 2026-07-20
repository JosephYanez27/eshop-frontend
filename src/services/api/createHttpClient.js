import axios from 'axios'

// Factory de cliente HTTP: cada microservicio de C# tiene su propia baseURL/DB,
// asi que se crea una instancia de axios por servicio en vez de una unica global.
export function createHttpClient(baseURL) {
  const client = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  client.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  client.interceptors.response.use(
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

  return client
}
