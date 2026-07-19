import httpClient from './httpClient'

// Plantilla de referencia para crear servicios que consuman los
// microservicios de C#. Duplica este archivo por recurso/dominio
// (ej. products.service.js, orders.service.js) y ajusta las rutas.
export const exampleService = {
  getAll(params) {
    return httpClient.get('/example', { params })
  },
  getById(id) {
    return httpClient.get(`/example/${id}`)
  },
  create(payload) {
    return httpClient.post('/example', payload)
  },
  update(id, payload) {
    return httpClient.put(`/example/${id}`, payload)
  },
  remove(id) {
    return httpClient.delete(`/example/${id}`)
  },
}
