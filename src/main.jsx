import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CartProvider } from '@/contexts/CartProvider'
import { ThemeProvider } from '@/contexts/ThemeProvider'
import { WishlistProvider } from '@/contexts/WishlistProvider'
import './index.css'
import App from './App'

const rootEl = document.getElementById('root')
if (!rootEl) {
  throw new Error('Root element #root not found')
}

createRoot(rootEl).render(
  <StrictMode>
    <ThemeProvider>
      <WishlistProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </WishlistProvider>
    </ThemeProvider>
  </StrictMode>,
)
