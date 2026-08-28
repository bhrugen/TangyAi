<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { AlertCircle, ArrowLeft, Check, Pencil, Plus, Trash2 } from '@lucide/vue'
import { createCategory, createProduct, deleteCategory, deleteProduct, listCategories, listProducts, updateCategory, updateProduct } from '../services/menu'
import { getSafeErrorMessage } from '../services/firebase'
import type { Category, CategoryInput, Product, ProductInput } from '../types/menu'

const products = ref<Product[]>([])
const categories = ref<Category[]>([])
const loading = ref(true)
const busy = ref(false)
const message = ref('')
const error = ref('')
const editingProduct = ref<string | null>(null)
const editingCategory = ref<string | null>(null)
const productForm = reactive<ProductInput>({ name: '', description: '', price: 0, categoryId: '', imageUrl: '', badge: '', isAvailable: true, dietaryTags: [], allergens: [], displayOrder: 0 })
const categoryForm = reactive<CategoryInput>({ name: '', description: '', displayOrder: 0, isActive: true })
const productErrors = computed(() => !productForm.name.trim() || !productForm.description.trim() || productForm.price < 0 || !productForm.categoryId)
const categoryErrors = computed(() => !categoryForm.name.trim())

async function loadData() {
  loading.value = true; error.value = ''
  try { [products.value, categories.value] = await Promise.all([listProducts(false), listCategories(false)]) } catch (loadError) { error.value = getSafeErrorMessage(loadError, 'Could not load admin data.') } finally { loading.value = false }
}
function resetProduct() { editingProduct.value = null; Object.assign(productForm, { name: '', description: '', price: 0, categoryId: categories.value[0]?.id ?? '', imageUrl: '', badge: '', isAvailable: true, dietaryTags: [], allergens: [], displayOrder: 0 }) }
function editProduct(product: Product) { editingProduct.value = product.id; Object.assign(productForm, { ...product }) }
function editCategory(category: Category) { editingCategory.value = category.id; Object.assign(categoryForm, { name: category.name, description: category.description ?? '', displayOrder: category.displayOrder, isActive: category.isActive }) }
function resetCategory() { editingCategory.value = null; Object.assign(categoryForm, { name: '', description: '', displayOrder: 0, isActive: true }) }
async function saveProduct() { if (productErrors.value) return; busy.value = true; error.value = ''; try { editingProduct.value ? await updateProduct(editingProduct.value, productForm) : await createProduct(productForm); message.value = 'Product saved.'; await loadData(); resetProduct() } catch (saveError) { error.value = getSafeErrorMessage(saveError, 'Could not save the product.') } finally { busy.value = false } }
async function saveCategory() { if (categoryErrors.value) return; busy.value = true; error.value = ''; try { editingCategory.value ? await updateCategory(editingCategory.value, categoryForm) : await createCategory(categoryForm); message.value = 'Category saved.'; await loadData(); resetCategory() } catch (saveError) { error.value = getSafeErrorMessage(saveError, 'Could not save the category.') } finally { busy.value = false } }
async function removeProduct(product: Product) { if (!confirm(`Delete ${product.name}?`)) return; busy.value = true; try { await deleteProduct(product.id); await loadData(); message.value = 'Product deleted.' } catch (removeError) { error.value = getSafeErrorMessage(removeError, 'Could not delete the product.') } finally { busy.value = false } }
async function removeCategory(category: Category) { if (!confirm(`Delete ${category.name}?`)) return; busy.value = true; try { await deleteCategory(category.id); await loadData(); message.value = 'Category deleted.' } catch (removeError) { error.value = getSafeErrorMessage(removeError, 'Could not delete the category.') } finally { busy.value = false } }
onMounted(async () => { await loadData(); resetProduct() })
</script>

<template>
  <main class="admin-shell"><header class="admin-header"><div class="admin-nav"><a class="back-link" href="/"><ArrowLeft :size="16" /> Back to menu</a><a class="contact-link" href="/contact">Contact us</a></div><p class="eyebrow">Casa Limone / Admin</p><h1>Menu studio</h1><p>Keep the menu current while the kitchen keeps moving.</p></header>
    <div v-if="message" class="notice success"><Check :size="18" /> {{ message }}</div><div v-if="error" class="notice failure"><AlertCircle :size="18" /> {{ error }}</div>
    <div v-if="loading" class="state-panel"><span class="spinner" aria-hidden="true"></span><p>Loading menu data...</p></div>
    <template v-else><section class="admin-grid">
      <div class="admin-panel"><div class="panel-heading"><div><p class="eyebrow">Catalog</p><h2>Products</h2></div><button class="button button-dark" type="button" @click="resetProduct"><Plus :size="16" /> New product</button></div>
        <form class="admin-form" @submit.prevent="saveProduct"><div class="form-grid"><label>Name<input v-model="productForm.name" required /></label><label>Price<input v-model.number="productForm.price" type="number" min="0" step="0.01" required /></label></div><label>Description<textarea v-model="productForm.description" required></textarea></label><div class="form-grid"><label>Category<select v-model="productForm.categoryId" required><option value="" disabled>Select a category</option><option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option></select></label><label>Image URL<input v-model="productForm.imageUrl" type="url" placeholder="https://..." /></label></div><label>Badge<input v-model="productForm.badge" placeholder="Best seller or Chef special" /></label><label class="checkbox-label"><input v-model="productForm.isAvailable" type="checkbox" /> Available to customers</label><div class="form-actions"><button class="button button-dark" :disabled="busy || productErrors" type="submit">{{ editingProduct ? 'Update product' : 'Save product' }}</button><button v-if="editingProduct" class="button button-light" type="button" @click="resetProduct">Cancel</button></div></form>
        <div class="admin-list"><article v-for="product in products" :key="product.id" class="admin-item"><div><strong>{{ product.name }}</strong><span>{{ product.isAvailable ? 'Available' : 'Hidden' }} · ${{ product.price.toFixed(2) }}</span></div><div class="item-actions"><button class="icon-button" type="button" :aria-label="`Edit ${product.name}`" @click="editProduct(product)"><Pencil :size="16" /></button><button class="icon-button danger" type="button" :aria-label="`Delete ${product.name}`" @click="removeProduct(product)"><Trash2 :size="16" /></button></div></article></div>
      </div>
      <div class="admin-panel"><div class="panel-heading"><div><p class="eyebrow">Taxonomy</p><h2>Categories</h2></div><button class="button button-light" type="button" @click="resetCategory"><Plus :size="16" /> New category</button></div><form class="admin-form" @submit.prevent="saveCategory"><label>Name<input v-model="categoryForm.name" required /></label><label>Description<textarea v-model="categoryForm.description"></textarea></label><label class="checkbox-label"><input v-model="categoryForm.isActive" type="checkbox" /> Visible in menu</label><div class="form-actions"><button class="button button-dark" :disabled="busy || categoryErrors" type="submit">{{ editingCategory ? 'Update category' : 'Save category' }}</button><button v-if="editingCategory" class="button button-light" type="button" @click="resetCategory">Cancel</button></div></form><div class="admin-list"><article v-for="category in categories" :key="category.id" class="admin-item"><div><strong>{{ category.name }}</strong><span>{{ category.isActive ? 'Active' : 'Hidden' }}</span></div><div class="item-actions"><button class="icon-button" type="button" :aria-label="`Edit ${category.name}`" @click="editCategory(category)"><Pencil :size="16" /></button><button class="icon-button danger" type="button" :aria-label="`Delete ${category.name}`" @click="removeCategory(category)"><Trash2 :size="16" /></button></div></article></div></div>
    </section></template>
  </main>
</template>
