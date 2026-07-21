<script setup>
import { ref, computed, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import ProductCard from '../components/ProductCard.vue'
import ProductFormModal from '../components/ProductFormModal.vue'
import { productsService } from '../services/api/products.service'
import { useCart } from '../composables/useCart'
import { useUserRole } from '../composables/useUserRole'
import { useProductModal } from '../composables/useProductModal'
import { useCustomerName } from '../composables/useCustomerName'
import './styles/CatalogView.css'

const { role } = useUserRole()
const { items: cartItems, addItem } = useCart()
const { isOpen, mode, editingProduct, openEdit, close } = useProductModal()
const { customerName } = useCustomerName()

const PAGE_SIZE = 10

const products = ref([])
const catalogCategories = ref([])
const loading = ref(true)
const error = ref(null)
const deletingId = ref(null)
const searchQuery = ref('')
const activeCategory = ref(null)
const viewMode = ref('all') // 'all' | 'search' | 'category'
const pageNumber = ref(1)
const hasNextPage = ref(false)

const needsCustomerName = computed(
  () => role.value === 'employee' && customerName.value.trim() === ''
)

async function loadCategories() {
  try {
    const { data } = await productsService.getAll()
    catalogCategories.value = [...new Set((data.products ?? []).flatMap((p) => p.category ?? []))]
  } catch (err) {
    // Los chips de categoria son un extra: si falla, simplemente no se muestran.
  }
}

async function loadProducts(page = 1) {
  loading.value = true
  error.value = null
  viewMode.value = 'all'
  activeCategory.value = null
  searchQuery.value = ''
  pageNumber.value = page
  try {
    const { data } = await productsService.getPage({ pageNumber: page, pageSize: PAGE_SIZE })
    const list = data.products ?? []
    products.value = list
    hasNextPage.value = list.length === PAGE_SIZE
  } catch (err) {
    error.value = 'No se pudo cargar el catalogo. Intenta de nuevo mas tarde.'
  } finally {
    loading.value = false
  }
}

function nextPage() {
  if (!hasNextPage.value || loading.value) return
  loadProducts(pageNumber.value + 1)
}

function prevPage() {
  if (pageNumber.value <= 1 || loading.value) return
  loadProducts(pageNumber.value - 1)
}

async function searchProducts() {
  const query = searchQuery.value.trim()
  if (!query) return

  activeCategory.value = null
  viewMode.value = 'search'
  loading.value = true
  error.value = null
  try {
    const { data } = await productsService.searchByName(query)
    products.value = data.products
  } catch (err) {
    error.value = 'No se pudo buscar productos. Intenta de nuevo.'
  } finally {
    loading.value = false
  }
}

function clearSearch() {
  searchQuery.value = ''
  loadProducts()
}

async function filterByCategory(category) {
  searchQuery.value = ''

  if (activeCategory.value === category) {
    return loadProducts()
  }

  activeCategory.value = category
  viewMode.value = 'category'
  loading.value = true
  error.value = null
  try {
    const { data } = await productsService.getByCategory(category)
    products.value = data.products
  } catch (err) {
    error.value = 'No se pudo filtrar por categoria. Intenta de nuevo.'
  } finally {
    loading.value = false
  }
}

function isInCart(productId) {
  return cartItems.value.some((item) => item.productId === productId)
}

function addToCart(product) {
  if (needsCustomerName.value) return

  addItem({ id: product.id, name: product.name, price: product.price })
}

function editProduct(product) {
  openEdit(product)
}

async function deleteProduct(product) {
  const confirmed = window.confirm(`Eliminar "${product.name}"? Esta accion no se puede deshacer.`)
  if (!confirmed) return

  deletingId.value = product.id
  try {
    await productsService.remove(product.id)
    products.value = products.value.filter((item) => item.id !== product.id)
  } catch (err) {
    error.value = 'No se pudo eliminar el producto. Intenta de nuevo.'
  } finally {
    deletingId.value = null
  }
}

function onProductSaved() {
  close()
  loadProducts(1)
  loadCategories()
}

onMounted(() => {
  loadProducts(1)
  loadCategories()
})
</script>

<template>
  <section class="catalog">
    <h1>Catalogo</h1>
    <p class="subtitle">
      Encuentra smartphones, laptops, accesorios y componentes de las mejores marcas al mejor precio.
    </p>

    <div class="perks">
      <span class="perk">
        <Icon icon="material-symbols-light:local-shipping-outline" width="18" />
        Envio gratis desde $999
      </span>
      <span class="perk">
        <Icon icon="material-symbols-light:verified-outline" width="18" />
        Garantia oficial
      </span>
      <span class="perk">
        <Icon icon="material-symbols-light:lock-outline" width="18" />
        Pago seguro
      </span>
    </div>

    <form class="search-bar" @submit.prevent="searchProducts">
      <Icon icon="material-symbols-light:search" width="20" />
      <input v-model="searchQuery" type="text" placeholder="Buscar por nombre..." />
      <button v-if="searchQuery" type="button" class="clear-search" title="Limpiar busqueda" @click="clearSearch">
        <Icon icon="material-symbols-light:close" width="16" />
      </button>
    </form>

    <div class="filters">
      <button
        type="button"
        class="filter"
        :class="{ 'filter--active': viewMode === 'all' }"
        @click="loadProducts(1)"
      >
        Todos
      </button>
      <button
        v-for="category in catalogCategories"
        :key="category"
        type="button"
        class="filter"
        :class="{ 'filter--active': activeCategory === category }"
        @click="filterByCategory(category)"
      >
        {{ category }}
      </button>
    </div>

    <p v-if="needsCustomerName" class="notice">
      <Icon icon="material-symbols-light:info-outline" width="18" />
      Ingresa tu nombre de usuario en el menu para poder agregar productos al carrito.
    </p>

    <p v-if="loading" class="state">Cargando productos...</p>
    <p v-else-if="error" class="state state--error">{{ error }}</p>
    <p v-else-if="products.length === 0" class="state">Todavia no hay productos disponibles.</p>

    <div v-else class="products">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        :can-add-to-cart="role === 'employee'"
        :cart-disabled="needsCustomerName"
        :can-manage="role === 'admin'"
        :added="isInCart(product.id)"
        @add-to-cart="addToCart"
        @edit-product="editProduct"
        @delete-product="deleteProduct"
      />
    </div>

    <div v-if="viewMode === 'all' && !loading && products.length > 0" class="pagination">
      <button type="button" class="page-btn" :disabled="pageNumber <= 1" @click="prevPage">
        <Icon icon="material-symbols-light:chevron-left" width="20" />
        Anterior
      </button>
      <span class="page-indicator">Pagina {{ pageNumber }}</span>
      <button type="button" class="page-btn" :disabled="!hasNextPage" @click="nextPage">
        Siguiente
        <Icon icon="material-symbols-light:chevron-right" width="20" />
      </button>
    </div>

    <ProductFormModal
      :open="isOpen"
      :mode="mode"
      :product="editingProduct"
      @close="close"
      @saved="onProductSaved"
    />
  </section>
</template>
