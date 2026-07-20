<script setup>
import { ref, onMounted } from 'vue'
import { productsService } from '../services/api/products.service'
import './styles/CatalogView.css'

const products = ref([])
const loading = ref(true)
const error = ref(null)

const priceFormatter = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' })

async function loadProducts() {
  loading.value = true
  error.value = null
  try {
    const { data } = await productsService.getAll()
    products.value = data.products
  } catch (err) {
    error.value = 'No se pudo cargar el catalogo. Intenta de nuevo mas tarde.'
  } finally {
    loading.value = false
  }
}

onMounted(loadProducts)
</script>

<template>
  <section class="catalog">
    <h1>Catalogo</h1>

    <p v-if="loading" class="state">Cargando productos...</p>
    <p v-else-if="error" class="state state--error">{{ error }}</p>
    <p v-else-if="products.length === 0" class="state">Todavia no hay productos disponibles.</p>

    <div v-else class="products">
      <div v-for="product in products" :key="product.id" class="product-card">
        <div class="tags">
          <span v-for="tag in product.category" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <h2>{{ product.name }}</h2>
        <p class="description">{{ product.description }}</p>
        <p class="price">{{ priceFormatter.format(product.price) }}</p>
      </div>
    </div>
  </section>
</template>
