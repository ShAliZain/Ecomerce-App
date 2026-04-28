/**
 * Single source of truth for REST paths (relative to API_BASE_URL).
 * Use these values with `apiRequest` from `@/services/api.js`.
 */
export const API_BASE_URL = 'https://fakestoreapi.com'

export const ENDPOINTS = {
  products: '/products',
  product: (id) => `/products/${id}`,
  categories: '/products/categories',
  productsInCategory: (category) =>
    `/products/category/${encodeURIComponent(category)}`,
  carts: '/carts',
  cart: (id) => `/carts/${id}`,
}
