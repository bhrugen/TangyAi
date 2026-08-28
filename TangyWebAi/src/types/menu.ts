import type { Timestamp } from 'firebase/firestore'

export interface Category {
  id: string
  name: string
  description?: string
  displayOrder: number
  isActive: boolean
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  categoryId: string
  imageUrl?: string
  badge?: string
  isAvailable: boolean
  dietaryTags: string[]
  allergens: string[]
  displayOrder: number
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

export type ProductInput = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>
export type CategoryInput = Omit<Category, 'id' | 'createdAt' | 'updatedAt'>
