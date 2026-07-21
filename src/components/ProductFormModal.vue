<script setup>
import { reactive, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import BtnPrimary from './BtnPrimary.vue'
import { productsService } from '../services/api/products.service'
import './styles/ProductFormModal.css'

const props = defineProps({
  open: { type: Boolean, default: false },
  mode: { type: String, default: 'create' }, // 'create' | 'edit'
  product: { type: Object, default: null },
})

const emit = defineEmits(['close', 'saved'])

const initialForm = () => ({
  name: '',
  description: '',
  category: '',
  imageFiles: '',
  price: '',
})

const form = reactive(initialForm())
const saving = ref(false)
const error = ref(null)

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return
    error.value = null
    if (props.mode === 'edit' && props.product) {
      Object.assign(form, {
        name: props.product.name,
        description: props.product.description,
        category: (props.product.category ?? []).join(', '),
        imageFiles: props.product.imageFiles,
        price: props.product.price,
      })
    } else {
      Object.assign(form, initialForm())
    }
  }
)

function close() {
  if (saving.value) return
  emit('close')
}

async function submit() {
  saving.value = true
  error.value = null
  try {
    const payload = {
      name: form.name,
      description: form.description,
      category: form.category
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
      imageFiles: form.imageFiles,
      price: Number(form.price),
    }
    if (props.mode === 'edit' && props.product) {
      await productsService.update(props.product.id, payload)
    } else {
      await productsService.create(payload)
    }
    emit('saved')
  } catch (err) {
    error.value = props.mode === 'edit'
      ? 'No se pudo guardar los cambios. Intenta de nuevo.'
      : 'No se pudo crear el producto. Intenta de nuevo.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div v-if="open" class="modal-backdrop" @click.self="close">
    <div class="modal">
      <header class="modal-header">
        <h2>{{ mode === 'edit' ? 'Editar producto' : 'Nuevo producto' }}</h2>
        <button type="button" class="icon-btn" title="Cerrar" @click="close">
          <Icon icon="material-symbols-light:close" width="22" />
        </button>
      </header>

      <form class="modal-form" @submit.prevent="submit">
        <label>
          Nombre
          <input v-model="form.name" type="text" required />
        </label>

        <label>
          Descripcion
          <textarea v-model="form.description" rows="3" required></textarea>
        </label>

        <label>
          Categorias (separadas por coma)
          <input v-model="form.category" type="text" placeholder="Electronics, Smartphones" required />
        </label>

        <label>
          Imagen (URL)
          <input v-model="form.imageFiles" type="url" placeholder="https://ejemplo.com/imagen.png" required />
        </label>

        <label>
          Precio
          <input v-model="form.price" type="number" min="0" step="0.01" required />
        </label>

        <p v-if="error" class="modal-error">{{ error }}</p>

        <div class="modal-actions">
          <button type="button" class="btn-secondary" :disabled="saving" @click="close">Cancelar</button>
          <BtnPrimary type="submit" size="sm" :disabled="saving">
            {{ saving ? 'Guardando...' : (mode === 'edit' ? 'Guardar cambios' : 'Crear producto') }}
          </BtnPrimary>
        </div>
      </form>
    </div>
  </div>
</template>
