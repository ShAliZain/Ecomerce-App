export const ROUTES = {
  home: '/',
  about: 'about',
  cart: 'cart',
  wishlist: 'wishlist',
  /** Relative child path pattern for the router config */
  productDetail: 'product/:productId',
}

export function productUrl(id) {
  return `/product/${id}`
}
