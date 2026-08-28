<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { AlertCircle, ArrowRight, Search, UtensilsCrossed, X } from '@lucide/vue'
import { listCategories, listProducts } from '../services/menu'
import { getSafeErrorMessage } from '../services/firebase'
import type { Category, Product } from '../types/menu'
import { getActiveCategories, getVisibleProducts } from '../utils/menu'

const products = ref<Product[]>([])
const categories = ref<Category[]>([])
const search = ref('')
const selectedCategory = ref('all')
const selectedProduct = ref<Product | null>(null)
const dialogClose = ref<HTMLButtonElement | null>(null)
const loading = ref(true)
const error = ref('')

const visibleCategories = computed(() => getActiveCategories(categories.value))
const filteredProducts = computed(() => getVisibleProducts(products.value, search.value, selectedCategory.value))

function categoryName(id: string) {
  return categories.value.find((category) => category.id === id)?.name ?? 'Menu item'
}

async function loadMenu() {
  loading.value = true
  error.value = ''
  try {
    const [loadedProducts, loadedCategories] = await Promise.all([listProducts(), listCategories()])
    products.value = loadedProducts
    categories.value = loadedCategories
  } catch (loadError) {
    error.value = getSafeErrorMessage(loadError, 'We could not load the menu right now. Please try again.')
  } finally {
    loading.value = false
  }
}

onMounted(loadMenu)
watch(selectedProduct, async (product) => {
  if (product) {
    await nextTick()
    dialogClose.value?.focus()
  }
})
</script>

<template>
  <main class="page-shell">
    <section class="menu-hero">
      <nav class="topbar" aria-label="Primary navigation">
        <a class="brand" href="/" aria-label="Casa Limone home"><UtensilsCrossed :size="20" /> Casa Limone</a>
        <div class="nav-links"><a class="contact-link" href="/contact">Contact us</a><a class="admin-link" href="/admin">Manage menu <ArrowRight :size="16" /></a></div>
      </nav>
      <div class="hero-copy">
        <p class="eyebrow">Seasonal Italian kitchen</p>
        <h1>Good food, made to linger over.</h1>
        <p>Handmade pasta, fire-kissed plates, and bright little reasons to stay for dessert.</p>
      </div>
    </section>

    <section class="menu-content" aria-labelledby="menu-heading">
      <div class="section-heading">
        <div><p class="eyebrow">Our menu</p><h2 id="menu-heading">Find your next favorite.</h2></div>
        <p class="result-count" aria-live="polite">{{ filteredProducts.length }} dishes</p>
      </div>

      <div class="filters" role="search">
        <label class="search-field"><Search :size="18" /><span class="sr-only">Search menu</span><input v-model="search" type="search" placeholder="Search dishes or ingredients" /></label>
        <label class="select-field"><span class="sr-only">Filter by category</span><select v-model="selectedCategory"><option value="all">All dishes</option><option v-for="category in visibleCategories" :key="category.id" :value="category.id">{{ category.name }}</option></select></label>
      </div>

      <div v-if="loading" class="state-panel"><span class="spinner" aria-hidden="true"></span><p>Setting the table...</p></div>
      <div v-else-if="error" class="state-panel error-state"><AlertCircle :size="24" /><p>{{ error }}</p><button class="button button-dark" type="button" @click="loadMenu">Try again</button></div>
      <div v-else-if="filteredProducts.length === 0" class="state-panel"><p class="eyebrow">Nothing here yet</p><h3>Try another search or category.</h3></div>
      <div v-else class="product-grid">
        <button v-for="product in filteredProducts" :key="product.id" class="product-card" type="button" @click="selectedProduct = product">
          <div class="product-image" :class="{ placeholder: !product.imageUrl }"><img v-if="product.imageUrl" :src="product.imageUrl" :alt="product.name" loading="lazy" /><UtensilsCrossed v-else :size="34" /><span v-if="product.badge" class="product-badge">{{ product.badge }}</span></div>
          <div class="product-meta"><span class="category-label">{{ categoryName(product.categoryId) }}</span><span class="price">${{ product.price.toFixed(2) }}</span></div>
          <h3>{{ product.name }}</h3><p>{{ product.description }}</p>
          <span class="view-item">View dish <ArrowRight :size="15" /></span>
        </button>
      </div>
    </section>

    <div v-if="selectedProduct" class="dialog-backdrop" role="presentation" @click.self="selectedProduct = null">
      <section class="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title" @keydown.esc="selectedProduct = null">
        <button ref="dialogClose" class="icon-button dialog-close" type="button" aria-label="Close dish details" @click="selectedProduct = null"><X :size="20" /></button>
        <div class="detail-image" :class="{ placeholder: !selectedProduct.imageUrl }"><img v-if="selectedProduct.imageUrl" :src="selectedProduct.imageUrl" :alt="selectedProduct.name" /><UtensilsCrossed v-else :size="46" /><span v-if="selectedProduct.badge" class="product-badge">{{ selectedProduct.badge }}</span></div>
        <p class="eyebrow">{{ categoryName(selectedProduct.categoryId) }}</p><h2 id="detail-title">{{ selectedProduct.name }}</h2><p>{{ selectedProduct.description }}</p>
        <div class="detail-row"><strong>${{ selectedProduct.price.toFixed(2) }}</strong><span v-if="selectedProduct.dietaryTags.length">{{ selectedProduct.dietaryTags.join(' · ') }}</span></div>
        <p v-if="selectedProduct.allergens.length" class="allergens">Contains: {{ selectedProduct.allergens.join(', ') }}</p>
      </section>
    </div>
  </main>
</template>
