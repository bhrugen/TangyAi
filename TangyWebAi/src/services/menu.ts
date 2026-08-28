import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { getFirebaseDb } from './firebase'
import type { Category, CategoryInput, Product, ProductInput } from '../types/menu'

const toNumber = (value: unknown, fallback = 0) => (typeof value === 'number' ? value : fallback)
const toStringArray = (value: unknown) => (Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [])

export async function listCategories(publicOnly = true) {
  const constraints = publicOnly ? [where('isActive', '==', true)] : []
  const snapshot = await getDocs(query(collection(getFirebaseDb(), 'categories'), ...constraints))
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }) as Category)
    .sort((first, second) => first.displayOrder - second.displayOrder)
}

export async function listProducts(publicOnly = true) {
  const constraints = publicOnly ? [where('isAvailable', '==', true)] : []
  const snapshot = await getDocs(query(collection(getFirebaseDb(), 'products'), ...constraints))
  return snapshot.docs.map((item) => {
    const data = item.data()
    return {
      id: item.id,
      ...data,
      badge: typeof data.badge === 'string' ? data.badge : undefined,
      price: toNumber(data.price),
      displayOrder: toNumber(data.displayOrder),
      dietaryTags: toStringArray(data.dietaryTags),
      allergens: toStringArray(data.allergens),
    }
  }).sort((first, second) => first.displayOrder - second.displayOrder) as Product[]
}

export async function createProduct(input: ProductInput) {
  return addDoc(collection(getFirebaseDb(), 'products'), {
    ...input,
    name: input.name.trim(),
    description: input.description.trim(),
    badge: input.badge?.trim() ?? '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function updateProduct(id: string, input: ProductInput) {
  return updateDoc(doc(getFirebaseDb(), 'products', id), {
    ...input,
    name: input.name.trim(),
    description: input.description.trim(),
    badge: input.badge?.trim() ?? '',
    updatedAt: serverTimestamp(),
  })
}

export async function deleteProduct(id: string) {
  return deleteDoc(doc(getFirebaseDb(), 'products', id))
}

export async function createCategory(input: CategoryInput) {
  return addDoc(collection(getFirebaseDb(), 'categories'), {
    ...input,
    name: input.name.trim(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function updateCategory(id: string, input: CategoryInput) {
  return updateDoc(doc(getFirebaseDb(), 'categories', id), {
    ...input,
    name: input.name.trim(),
    updatedAt: serverTimestamp(),
  })
}

export async function deleteCategory(id: string) {
  const references = await getDocs(query(collection(getFirebaseDb(), 'products'), where('categoryId', '==', id)))
  if (!references.empty) {
    throw new Error(`This category is assigned to ${references.size} product${references.size === 1 ? '' : 's'}. Reassign them before deleting it.`)
  }
  return deleteDoc(doc(getFirebaseDb(), 'categories', id))
}
