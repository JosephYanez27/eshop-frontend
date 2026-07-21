<script setup>
import './styles/BtnPrimary.css'
const props = defineProps({
  type: { type: String, default: 'button' },
  size: { type: String, default: 'md' }, // 'sm' | 'md' | 'lg'
})
</script>

<template>
  <button :type="type" :class="['btn-primary', `btn-primary--${props.size}`]">
    <slot />
  </button>
</template>
