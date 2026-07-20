<script setup>
import { Icon } from '@iconify/vue'
import './styles/ContactView.css'

const profile = {
  name: 'Jesus Gonzalez',
  role: 'Desarrollador — Proyecto escolar',
}

const details = [
  { icon: 'material-symbols-light:badge-outline', title: 'Matricula', value: '23300067' },
  { icon: 'mdi:github', title: 'GitHub', value: 'JesusTrz', href: 'https://github.com/JesusTrz' },
  { icon: 'material-symbols-light:mail-outline', title: 'Correo', value: '23300067@uttt.edu.mx', href: 'mailto:23300067@uttt.edu.mx' },
  { icon: 'mdi:instagram', title: 'Instagram', value: '_jesus.gnz_', href: 'https://instagram.com/_jesus.gnz_' },
]
</script>

<template>
  <section class="contact">
    <div class="profile">
      <Icon icon="material-symbols-light:account-circle-outline" width="64" />
      <div>
        <h1>{{ profile.name }}</h1>
        <p class="role">{{ profile.role }}</p>
      </div>
    </div>

    <p class="intro">
      Frontend de Proyecto de Microservicios de la materia Desarrollo Web Integral.
      Desarrollado con Vue.js + Vite y Backend con .Net 9.0 y C#
    </p>

    <div class="cards">
      <component
        :is="detail.href ? 'a' : 'div'"
        v-for="detail in details"
        :key="detail.title"
        class="card"
        :href="detail.href"
        :target="detail.href ? '_blank' : undefined"
        :rel="detail.href ? 'noopener noreferrer' : undefined"
      >
        <Icon :icon="detail.icon" width="24" />
        <h3>{{ detail.title }}</h3>
        <p>{{ detail.value }}</p>
      </component>
    </div>
  </section>
</template>
