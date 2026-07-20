import { ref, watch } from 'vue'

const STORAGE_KEY = 'vnetshop_role'

const storedRole = localStorage.getItem(STORAGE_KEY)
const role = ref(storedRole === 'admin' ? 'admin' : 'employee')

watch(role, (value) => {
  localStorage.setItem(STORAGE_KEY, value)
})

// Simulacion de rol solo en el front (empleado / admin), sin backend detras.
export function useUserRole() {
  function toggleRole() {
    role.value = role.value === 'employee' ? 'admin' : 'employee'
  }

  return { role, toggleRole }
}
