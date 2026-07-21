import { createHttpClient } from './createHttpClient'

// Microservicio de catalogo de productos (baseURL ya incluye /products).
const catalogClient = createHttpClient(import.meta.env.VITE_API_CATALOG_URL)

export const productsService = {
  getAll(params) {
    return catalogClient.get('', { params })
  },
  getPage({ pageNumber = 1, pageSize = 10 } = {}) {
    return catalogClient.get('/page', { params: { pageNumber, pageSize } })
  },
  searchByName(name) {
    return catalogClient.get(`/search/${encodeURIComponent(name)}`)
  },
  getByCategory(category) {
    return catalogClient.get(`/category/${encodeURIComponent(category)}`)
  },
  create(product) {
    return catalogClient.post('', product)
  },
  update(id, product) {
    return catalogClient.put(`/${id}`, product)
  },
  remove(id) {
    return catalogClient.delete(`/${id}`)
  },
}
