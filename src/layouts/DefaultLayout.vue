<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useUserRole } from '../composables/useUserRole'
import { useCart } from '../composables/useCart'
import './styles/DefaultLayout.css'

const router = useRouter()
const { role, toggleRole } = useUserRole()
const { itemCount } = useCart()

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

      <nav class="nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="{ name: item.name }"
          class="nav-link"
          exact-active-class="nav-link--active"
        >
          <Icon :icon="item.icon" width="20" />
          <span>{{ item.title }}</span>
        </RouterLink>
      </nav>

      <div class="actions">
        <button v-if="role === 'employee'" type="button" class="icon-btn" title="Carrito">
          <Icon icon="material-symbols-light:shopping-bag-outline-sharp" width="30" />
          <span v-if="itemCount > 0" class="cart-badge">{{ itemCount }}</span>
        </button>

        <button v-if="role === 'admin'" type="button" class="icon-btn" title="Agregar producto">
          <Icon icon="material-symbols-light:add-circle-outline" width="26" />
        </button>
        <button v-if="role === 'admin'" type="button" class="icon-btn" title="Eliminar producto">
          <Icon icon="material-symbols-light:delete-outline" width="26" />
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
    </header>

    <main class="view">
      <RouterView />
    </main>
  </div>
</template>
