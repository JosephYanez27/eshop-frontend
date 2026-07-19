<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import './styles/DefaultLayout.css'

const router = useRouter()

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
          active-class="nav-link--active"
        >
          <Icon :icon="item.icon" width="20" />
          <span>{{ item.title }}</span>
        </RouterLink>
      </nav>

      <div class="actions">
        <Icon icon="material-symbols-light:shopping-bag-outline-sharp" width="30" />
      </div>
    </header>

    <main class="view">
      <RouterView />
    </main>
  </div>
</template>
