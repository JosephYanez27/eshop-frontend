<script setup>
import { Icon } from '@iconify/vue'
import './styles/AboutView.css'

const stats = [
  { value: '10+', label: 'Anos en el mercado' },
  { value: '50.000+', label: 'Clientes satisfechos' },
  { value: '1.200+', label: 'Productos disponibles' },
  { value: '15', label: 'Marcas asociadas' },
]

const values = [
  { icon: 'material-symbols-light:handshake-outline', title: 'Confianza', description: 'Productos originales y garantizados en cada compra.' },
  { icon: 'material-symbols-light:bolt-outline', title: 'Innovacion', description: 'Siempre a la vanguardia con lo ultimo en tecnologia.' },
  { icon: 'material-symbols-light:diversity-3-outline', title: 'Cercania', description: 'Asesoria personalizada antes, durante y despues de la compra.' },
]
</script>

<template>
  <section class="about">
    <h1>Acerca de V-Net Shop</h1>
    <p>
      Somos una tienda de tecnologia dedicada a acercar los mejores equipos, componentes y
      accesorios a estudiantes, profesionales y empresas. Desde nuestros inicios buscamos
      simplificar la forma en que las personas eligen y compran tecnologia.
    </p>

    <div class="stats">
      <div v-for="stat in stats" :key="stat.label" class="stat">
        <span class="stat-value">{{ stat.value }}</span>
        <span class="stat-label">{{ stat.label }}</span>
      </div>
    </div>

    <h2>Nuestros valores</h2>
    <div class="cards">
      <div v-for="value in values" :key="value.title" class="card">
        <Icon :icon="value.icon" width="24" />
        <h3>{{ value.title }}</h3>
        <p>{{ value.description }}</p>
      </div>
    </div>
  </section>
</template>
