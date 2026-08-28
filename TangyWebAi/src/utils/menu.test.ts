import { describe, expect, it } from 'vitest'
import { getActiveCategories, getVisibleProducts } from './menu'
import type { Category, Product } from '../types/menu'

const product = (values: Partial<Product>): Product => ({ id: '1', name: 'Lemon pasta', description: 'Bright handmade pasta', price: 18, categoryId: 'pasta', imageUrl: '', isAvailable: true, dietaryTags: [], allergens: [], displayOrder: 0, ...values })
const category = (values: Partial<Category>): Category => ({ id: '1', name: 'Pasta', displayOrder: 0, isActive: true, ...values })

describe('menu filtering', () => {
  it('searches name and description case-insensitively', () => {
    expect(getVisibleProducts([product({}), product({ id: '2', name: 'Tiramisu', description: 'Coffee cream', categoryId: 'dessert' })], 'BRIGHT', 'all')).toHaveLength(1)
    expect(getVisibleProducts([product({})], 'HANDMADE', 'all')).toHaveLength(1)
  })
  it('combines category filtering and hides unavailable products', () => {
    const products = [product({}), product({ id: '2', categoryId: 'dessert' }), product({ id: '3', isAvailable: false })]
    expect(getVisibleProducts(products, '', 'dessert')).toHaveLength(1)
    expect(getVisibleProducts(products, '', 'all')).toHaveLength(2)
  })

  it('trims search input and returns an empty list when nothing matches', () => {
    expect(getVisibleProducts([product({})], '  pasta  ', 'all')).toHaveLength(1)
    expect(getVisibleProducts([product({})], 'pizza', 'all')).toEqual([])
  })
  it('keeps a product badge visible with the product', () => {
    const visibleProducts = getVisibleProducts([product({ badge: 'Chef special' })], '', 'all')
    expect(visibleProducts).toHaveLength(1)
    expect(visibleProducts[0]?.badge).toBe('Chef special')
  })

  it('does not mutate the category input while sorting', () => {
    const categories = [category({ id: 'late', displayOrder: 2 }), category({ id: 'early', displayOrder: 1 })]
    const originalOrder = categories.map((item) => item.id)

    expect(getActiveCategories(categories).map((item) => item.id)).toEqual(['early', 'late'])
    expect(categories.map((item) => item.id)).toEqual(originalOrder)
  })

  it('returns active categories in display order', () => {
    expect(getActiveCategories([category({ id: 'late', displayOrder: 2 }), category({ id: 'hidden', isActive: false }), category({ id: 'early', displayOrder: 1 })]).map((item) => item.id)).toEqual(['early', 'late'])
  })
})
