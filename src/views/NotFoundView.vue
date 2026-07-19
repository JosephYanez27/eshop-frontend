<script setup>
import { Icon } from '@iconify/vue'
</script>

<template>
  <section class="not-found">
    <Icon icon="mdi:alert-circle-outline" width="48" />
    <h1>404</h1>
    <p>La pagina que buscas no existe.</p>
    <RouterLink to="/">Volver al inicio</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  color: var(--text);
}

.not-found h1 {
  margin: 8px 0 0;
}

.not-found a {
  color: var(--accent);
  margin-top: 12px;
}
</style>
