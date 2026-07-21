<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useUserRole } from '../composables/useUserRole'
import { useCart } from '../composables/useCart'
import { useProductModal } from '../composables/useProductModal'
import { useCustomerName } from '../composables/useCustomerName'
import CartModal from '../components/CartModal.vue'
import './styles/DefaultLayout.css'

const router = useRouter()
const { role, toggleRole } = useUserRole()
const { itemCount } = useCart()
const { openCreate } = useProductModal()
const { customerName } = useCustomerName()

const nameInput = ref(customerName.value)

function commitCustomerName() {
  customerName.value = nameInput.value.trim()
}

const mobileMenuOpen = ref(false)
const cartModalOpen = ref(false)

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

function addProduct() {
  closeMobileMenu()
  openCreate()
  if (router.currentRoute.value.name !== 'catalog') {
    router.push({ name: 'catalog' })
  }
}

// Los items del menu salen de las rutas hijas del layout que declaran meta.title.
// Para agregar una vista al menu solo hace falta registrar la ruta en src/router/index.js
const navItems = computed(() =>
  router.options.routes
    .find((route) => route.path === '/')
    ?.children.filter((route) => route.meta?.title)
    .map((route) => ({
      name: route.name,
      title: route.meta.title,
      icon: route.meta.icon,
    })) ?? []
)
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">
        <Icon icon="material-symbols-light:electric-bolt-outline" width="28" />
        <span>V-Net Shop</span>
      </div>

      <nav class="nav" :class="{ 'nav--open': mobileMenuOpen }">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="{ name: item.name }"
          class="nav-link"
          exact-active-class="nav-link--active"
          @click="closeMobileMenu"
        >
          <Icon :icon="item.icon" width="20" />
          <span>{{ item.title }}</span>
        </RouterLink>
      </nav>

      <div class="actions">
        <input
          v-if="role === 'employee'"
          v-model="nameInput"
          type="text"
          class="customer-input"
          placeholder="Tu nombre de usuario"
          title="Nombre de usuario para el carrito"
          @change="commitCustomerName"
          @keyup.enter="commitCustomerName"
        />

        <button
          v-if="role === 'employee'"
          type="button"
          class="icon-btn"
          title="Carrito"
          @click="cartModalOpen = true"
        >
          <Icon icon="material-symbols-light:shopping-bag-outline-sharp" width="30" />
          <span v-if="itemCount > 0" class="cart-badge">{{ itemCount }}</span>
        </button>

        <button v-if="role === 'admin'" type="button" class="icon-btn" title="Agregar producto" @click="addProduct">
          <Icon icon="material-symbols-light:add-circle-outline" width="26" />
        </button>

        <button
          type="button"
          class="icon-btn"
          :title="role === 'employee' ? 'Rol: Empleado (clic para cambiar a Admin)' : 'Rol: Admin (clic para cambiar a Empleado)'"
          @click="toggleRole"
        >
          <Icon icon="material-symbols-light:supervised-user-circle-outline" width="30" />
        </button>
      </div>

      <button
        type="button"
        class="menu-toggle"
        title="Menu"
        @click="toggleMobileMenu"
      >
        <Icon :icon="mobileMenuOpen ? 'material-symbols-light:close' : 'material-symbols-light:menu'" width="26" />
      </button>
    </header>

    <main class="view">
      <RouterView />
    </main>

    <CartModal :open="cartModalOpen" @close="cartModalOpen = false" />
  </div>
</template>
