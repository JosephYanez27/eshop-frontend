<script setup>
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import BtnPrimary from './BtnPrimary.vue'
import './styles/ProductCard.css'

const props = defineProps({
  product: { type: Object, required: true },
  canAddToCart: { type: Boolean, default: true },
  cartDisabled: { type: Boolean, default: false },
  canManage: { type: Boolean, default: false },
  added: { type: Boolean, default: false },
})

defineEmits(['add-to-cart', 'edit-product', 'delete-product'])

const priceFormatter = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' })

const FALLBACK_IMAGE = 'https://placehold.co/400x300/f2f2f2/9c00cf?text=Sin+imagen'

// imageFiles ahora es una URL web real; si no viene o falla al cargar, se usa un placeholder.
const imageUrl = ref(props.product.imageFiles || FALLBACK_IMAGE)

function handleImageError() {
  imageUrl.value = FALLBACK_IMAGE
}
</script>

<template>
  <div class="product-card">
    <img :src="imageUrl" :alt="product.name" class="product-image" @error="handleImageError" />

    <div class="product-body">
      <div class="tags">
        <span v-for="tag in product.category" :key="tag" class="tag">{{ tag }}</span>
      </div>
      <h2>{{ product.name }}</h2>
      <p class="description">{{ product.description }}</p>

      <div class="product-footer">
        <span class="price">{{ priceFormatter.format(product.price) }}</span>
        <BtnPrimary
          v-if="canAddToCart"
          size="sm"
          :disabled="cartDisabled"
          :title="cartDisabled ? 'Ingresa tu nombre de usuario en el menu para agregar al carrito' : undefined"
          @click="$emit('add-to-cart', product)"
        >
          <Icon
            :icon="added ? 'material-symbols-light:check-circle-outline' : 'material-symbols-light:add-shopping-cart-outline'"
            width="18"
          />
          {{ added ? 'Añadido' : 'Agregar' }}
        </BtnPrimary>

        <div v-if="canManage" class="manage-actions">
          <button
            type="button"
            class="icon-btn"
            title="Editar producto"
            @click="$emit('edit-product', product)"
          >
            <Icon icon="material-symbols-light:edit-outline" width="20" />
          </button>
          <button
            type="button"
            class="icon-btn icon-btn--danger"
            title="Eliminar producto"
            @click="$emit('delete-product', product)"
          >
            <Icon icon="material-symbols-light:delete-outline" width="20" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
