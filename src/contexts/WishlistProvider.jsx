import { useCallback, useMemo, useState } from 'react'
import { WishlistContext } from './wishlist-context'

const STORAGE_KEY = 'luma-wishlist'

function getInitialWishlist() {
  if (typeof window === 'undefined') return []
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(getInitialWishlist)

  const persist = useCallback((next) => {
    setItems(next)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    }
  }, [])

  const toggleItem = useCallback(
    (product) => {
      const exists = items.some((p) => p.id === product.id)
      if (exists) {
        persist(items.filter((p) => p.id !== product.id))
      } else {
        persist([...items, product])
      }
    },
    [items, persist],
  )

  const isWishlisted = useCallback(
    (productId) => items.some((p) => p.id === productId),
    [items],
  )

  const clearWishlist = useCallback(() => {
    persist([])
  }, [persist])

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      toggleItem,
      isWishlisted,
      clearWishlist,
    }),
    [items, toggleItem, isWishlisted, clearWishlist],
  )

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  )
}
