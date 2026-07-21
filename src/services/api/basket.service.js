import { createHttpClient } from './createHttpClient'

// Microservicio de carrito (baseURL ya incluye /basket).
const basketClient = createHttpClient(import.meta.env.VITE_API_BASKET_URL)

export const basketService = {
  get(userName) {
    return basketClient.get(`/${userName}`)
  },
  save(userName, items) {
    return basketClient.post('', {
      cart: {
        userName,
        items,
      },
    })
  },
}
