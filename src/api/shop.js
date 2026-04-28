import { ENDPOINTS } from '@/constants/apiEndpoints'
import { apiRequest } from '@/services/api'

export function fetchProducts() {
  return apiRequest('GET', ENDPOINTS.products)
}

export function fetchProduct(id) {
  return apiRequest('GET', ENDPOINTS.product(id))
}

export function fetchCategories() {
  return apiRequest('GET', ENDPOINTS.categories)
}

export function fetchProductsByCategory(category) {
  return apiRequest('GET', ENDPOINTS.productsInCategory(category))
}
