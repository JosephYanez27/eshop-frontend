<script setup>
import { Icon } from '@iconify/vue'
import { useCart } from '../composables/useCart'
import './styles/CartModal.css'

defineProps({
  open: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const { items, loading, removeItem, updateQuantity, total } = useCart()

const priceFormatter = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' })

function close() {
  emit('close')
}

function increment(item) {
  updateQuantity(item.productId, item.quantity + 1)
}

function decrement(item) {
  if (item.quantity <= 1) return
  updateQuantity(item.productId, item.quantity - 1)
}
</script>

<template>
  <div v-if="open" class="modal-backdrop" @click.self="close">
    <div class="modal">
      <header class="modal-header">
        <h2>Tu carrito</h2>
        <button type="button" class="icon-btn" title="Cerrar" @click="close">
          <Icon icon="material-symbols-light:close" width="22" />
        </button>
      </header>

      <p v-if="loading" class="state">Cargando carrito...</p>
      <p v-else-if="items.length === 0" class="state">Tu carrito esta vacio.</p>

      <div v-else class="cart-items">
        <div v-for="item in items" :key="item.productId" class="cart-item">
          <div class="cart-item-info">
            <p class="cart-item-name">{{ item.productName }}</p>
            <p class="cart-item-price">{{ priceFormatter.format(item.price) }}</p>
          </div>

          <div class="qty-controls">
            <button type="button" class="qty-btn" @click="decrement(item)">-</button>
            <span>{{ item.quantity }}</span>
            <button type="button" class="qty-btn" @click="increment(item)">+</button>
          </div>

          <button
            type="button"
            class="icon-btn icon-btn--danger"
            title="Quitar del carrito"
            @click="removeItem(item.productId)"
          >
            <Icon icon="material-symbols-light:delete-outline" width="20" />
          </button>
        </div>
      </div>

      <footer v-if="items.length > 0" class="modal-footer">
        <span>Total</span>
        <strong>{{ priceFormatter.format(total) }}</strong>
      </footer>
    </div>
  </div>
</template>
