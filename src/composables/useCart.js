import { ref, computed, watch } from 'vue'
import { basketService } from '../services/api/basket.service'
import { useCustomerName } from './useCustomerName'

const items = ref([])
const loading = ref(false)

const { customerName } = useCustomerName()

function mapFromApi(apiItems) {
  return (apiItems ?? []).map((item) => ({
    productId: item.productId,
    productName: item.productName,
    price: item.price,
    quantity: item.quantity,
    color: item.color ?? '',
  }))
}

async function loadFromServer(userName) {
  loading.value = true
  try {
    const { data } = await basketService.get(userName)
    const cart = data?.cart ?? data ?? {}
    items.value = mapFromApi(cart.items)
  } catch (err) {
    // El backend no tiene todavia un carrito para este usuario en Redis (o el GET fallo).
    // Se crea uno vacio para que quede disponible desde ahora.
    items.value = []
    try {
      await basketService.save(userName, [])
    } catch (saveErr) {
      console.error('[Carrito] No se pudo crear el carrito inicial', saveErr)
    }
  } finally {
    loading.value = false
  }
}

async function persist() {
  if (!customerName.value) return
  try {
    await basketService.save(customerName.value, items.value)
  } catch (err) {
    console.error('[Carrito] No se pudo guardar el carrito en el servidor', err)
  }
}

// Al identificarse (o recuperar el nombre guardado al recargar la pagina),
// se trae el carrito que ya exista en Redis para ese usuario.
watch(
  customerName,
  (userName) => {
    if (userName) {
      loadFromServer(userName)
    } else {
      items.value = []
    }
  },
  { immediate: true }
)

export function useCart() {
  function addItem(product) {
    const existing = items.value.find((item) => item.productId === product.id)
    if (existing) {
      existing.quantity += 1
    } else {
      items.value.push({
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity: 1,
        color: '',
      })
    }
    persist()
  }

  function removeItem(productId) {
    items.value = items.value.filter((item) => item.productId !== productId)
    persist()
  }

  function updateQuantity(productId, quantity) {
    const item = items.value.find((entry) => entry.productId === productId)
    if (!item) return
    item.quantity = Math.max(1, quantity)
    persist()
  }

  function clear() {
    items.value = []
    persist()
  }

  const itemCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const total = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  return { items, loading, addItem, removeItem, updateQuantity, clear, itemCount, total }
}
