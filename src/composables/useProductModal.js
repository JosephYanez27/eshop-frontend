import { ref } from 'vue'

const isOpen = ref(false)
const mode = ref('create') // 'create' | 'edit'
const editingProduct = ref(null)

// Estado compartido: el boton "Agregar producto" del header y las acciones
// de editar/eliminar del catalogo controlan el mismo modal.
export function useProductModal() {
  function openCreate() {
    mode.value = 'create'
    editingProduct.value = null
    isOpen.value = true
  }

  function openEdit(product) {
    mode.value = 'edit'
    editingProduct.value = product
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
  }

  return { isOpen, mode, editingProduct, openCreate, openEdit, close }
}
