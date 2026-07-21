import { ref, watch } from 'vue'

const STORAGE_KEY = 'vnetshop_customer_name'

const customerName = ref(localStorage.getItem(STORAGE_KEY) ?? '')

watch(customerName, (value) => {
  if (value) {
    localStorage.setItem(STORAGE_KEY, value)
  } else {
    localStorage.removeItem(STORAGE_KEY)
  }
})

// Nombre de usuario del empleado, requerido antes de poder agregar al carrito.
// Se persiste para que al volver al sitio se recupere el mismo carrito en Redis.
export function useCustomerName() {
  return { customerName }
}
