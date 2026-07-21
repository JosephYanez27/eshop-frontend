<script setup>
import { ref, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import ProductCard from '../components/ProductCard.vue'
import { productsService } from '../services/api/products.service'
import { useCart } from '../composables/useCart'
import { useUserRole } from '../composables/useUserRole'
import { useCustomerName } from '../composables/useCustomerName'
import './styles/HomeView.css'

const categories = [
  { icon: 'material-symbols-light:laptop-mac-outline', title: 'Laptops', description: 'Equipos para trabajo, estudio y gaming.' },
  { icon: 'material-symbols-light:smartphone-outline', title: 'Smartphones', description: 'Los ultimos modelos de las mejores marcas.' },
  { icon: 'material-symbols-light:headphones-outline', title: 'Accesorios', description: 'Audifonos, teclados, mouses y mas.' },
  { icon: 'material-symbols-light:memory-outline', title: 'Componentes PC', description: 'Arma o actualiza tu computador.' },
]

const benefits = [
  { icon: 'material-symbols-light:local-shipping-outline', title: 'Envio rapido', description: 'Recibe tu pedido en 24-48 horas.' },
  { icon: 'material-symbols-light:verified-outline', title: 'Garantia oficial', description: 'Todos los productos con garantia del fabricante.' },
  { icon: 'material-symbols-light:support-agent-outline', title: 'Soporte tecnico', description: 'Te ayudamos antes y despues de tu compra.' },
  { icon: 'material-symbols-light:lock-outline', title: 'Pago seguro', description: 'Tus datos y transacciones siempre protegidos.' },
]

const { role } = useUserRole()
const { items: cartItems, addItem } = useCart()
const { customerName } = useCustomerName()

const featuredProducts = ref([])
const loadingFeatured = ref(true)
const featuredError = ref(null)

function isInCart(productId) {
  return cartItems.value.some((item) => item.productId === productId)
}

function addToCart(product) {
  if (role.value !== 'employee' || customerName.value.trim() === '') return
  addItem({ id: product.id, name: product.name, price: product.price })
}

async function loadFeaturedProducts() {
  loadingFeatured.value = true
  featuredError.value = null
  try {
    const { data } = await productsService.getPage({ pageNumber: 1, pageSize: 5 })
    featuredProducts.value = data.products ?? []
  } catch (err) {
    featuredError.value = 'No se pudieron cargar los productos destacados.'
  } finally {
    loadingFeatured.value = false
  }
}

onMounted(loadFeaturedProducts)
</script>

<template>
  <section class="home">
    <div class="hero">
      <h1>Tecnologia que impulsa tu dia a dia</h1>
      <p>En V-Net Shop encuentras laptops, smartphones, accesorios y componentes de las mejores marcas, con la mejor asesoria.</p>
      <RouterLink :to="{ name: 'catalog' }" class="btn-catalog">Ver catalogo</RouterLink>
    </div>

    <h2>Productos destacados</h2>
    <p v-if="loadingFeatured" class="state">Cargando productos...</p>
    <p v-else-if="featuredError" class="state state--error">{{ featuredError }}</p>
    <p v-else-if="featuredProducts.length === 0" class="state">Todavia no hay productos disponibles.</p>

    <template v-else>
      <div class="featured-products">
        <ProductCard
          v-for="product in featuredProducts"
          :key="product.id"
          :product="product"
          :can-add-to-cart="role === 'employee'"
          :cart-disabled="role === 'employee' && customerName.trim() === ''"
          :added="isInCart(product.id)"
          @add-to-cart="addToCart"
        />
      </div>

      <div class="see-more">
        <RouterLink :to="{ name: 'catalog' }" class="btn-catalog">Ver mas</RouterLink>
      </div>
    </template>

    <h2>Categorias destacadas</h2>
    <div class="cards">
      <div v-for="category in categories" :key="category.title" class="card">
        <Icon :icon="category.icon" width="24" />
        <h3>{{ category.title }}</h3>
        <p>{{ category.description }}</p>
      </div>
    </div>

    <h2>Por que comprar con nosotros</h2>
    <div class="cards">
      <div v-for="benefit in benefits" :key="benefit.title" class="card">
        <Icon :icon="benefit.icon" width="24" />
        <h3>{{ benefit.title }}</h3>
        <p>{{ benefit.description }}</p>
      </div>
    </div>
  </section>
</template>
