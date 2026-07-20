<script setup>
import { Icon } from '@iconify/vue'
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
</script>

<template>
  <section class="home">
    <div class="hero">
      <h1>Tecnologia que impulsa tu dia a dia</h1>
      <p>En V-Net Shop encuentras laptops, smartphones, accesorios y componentes de las mejores marcas, con la mejor asesoria.</p>
      <RouterLink :to="{ name: 'catalog' }" class="btn-catalog">Ver catalogo</RouterLink>
    </div>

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
