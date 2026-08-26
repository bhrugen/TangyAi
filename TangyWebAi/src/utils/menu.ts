import type { Category, Product } from '../types/menu'

export function getVisibleProducts(products: Product[], searchTerm: string, categoryId: string) {
  const term = searchTerm.trim().toLowerCase()
  return products
    .filter((product) => product.isAvailable)
    .filter((product) => categoryId === 'all' || product.categoryId === categoryId)
    .filter((product) => !term || `${product.name} ${product.description}`.toLowerCase().includes(term))
}

export function getActiveCategories(categories: Category[]) {
  return categories.filter((category) => category.isActive).sort((a, b) => a.displayOrder - b.displayOrder)
}
