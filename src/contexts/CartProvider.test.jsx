import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { CartProvider } from '@/contexts/CartProvider'
import { useCart } from '@/hooks/useCart'

function TestHarness() {
  const { itemCount, addItem, clear } = useCart()
  const product = {
    id: 1,
    title: 'Test Product',
    price: 9.99,
  }

  return (
    <div>
      <p>items:{itemCount}</p>
      <button type="button" onClick={() => addItem(product)}>
        add
      </button>
      <button type="button" onClick={clear}>
        clear
      </button>
    </div>
  )
}

describe('CartProvider', () => {
  it('adds and clears items', async () => {
    const user = userEvent.setup()
    render(
      <CartProvider>
        <TestHarness />
      </CartProvider>,
    )

    expect(screen.getByText('items:0')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'add' }))
    expect(screen.getByText('items:1')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'clear' }))
    expect(screen.getByText('items:0')).toBeInTheDocument()
  })
})
