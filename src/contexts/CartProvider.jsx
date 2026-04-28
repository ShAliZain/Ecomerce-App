import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context'

const STORAGE_KEY = 'luma-cart'

function getInitialCart() {
  if (typeof window === 'undefined') return []
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState(getInitialCart)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    }
  }, [lines])

  const addItem = useCallback((product, quantity = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.product.id === product.id)
      if (i === -1) {
        return [...prev, { product, quantity }]
      }
      const next = [...prev]
      next[i] = {
        ...next[i],
        quantity: next[i].quantity + quantity,
      }
      return next
    })
  }, [])

  const setQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) {
      setLines((prev) => prev.filter((l) => l.product.id !== productId))
      return
    }
    setLines((prev) =>
      prev.map((l) =>
        l.product.id === productId ? { ...l, quantity } : l,
      ),
    )
  }, [])

  const removeLine = useCallback((productId) => {
    setLines((prev) => prev.filter((l) => l.product.id !== productId))
  }, [])

  const clear = useCallback(() => {
    setLines([])
  }, [])

  const value = useMemo(() => {
    const itemCount = lines.reduce((s, l) => s + l.quantity, 0)
    const subtotal = lines.reduce(
      (s, l) => s + l.product.price * l.quantity,
      0,
    )
    return {
      lines,
      addItem,
      setQuantity,
      removeLine,
      clear,
      itemCount,
      subtotal,
    }
  }, [lines, addItem, setQuantity, removeLine, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
