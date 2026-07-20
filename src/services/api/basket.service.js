import { createHttpClient } from './createHttpClient'

// Microservicio de carrito (baseURL ya incluye /basket).
const basketClient = createHttpClient(import.meta.env.VITE_API_BASKET_URL)

// Sin login real todavia: el usuario del carrito queda hardcodeado.
const HARDCODED_USERNAME = 'cliente'

export const basketService = {
  get(userName = HARDCODED_USERNAME) {
    return basketClient.get(`/${userName}`)
  },
  save(items, userName = HARDCODED_USERNAME) {
    return basketClient.post('', {
      cart: {
        userName,
        items,
      },
    })
  },
}
