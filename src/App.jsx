import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { ROUTES } from '@/constants/routes'
import AboutPage from '@/pages/AboutPage'
import CartPage from '@/pages/CartPage'
import ProductDetailPage from '@/pages/ProductDetailPage'
import ShopPage from '@/pages/ShopPage'
import WishlistPage from '@/pages/WishlistPage'

const router = createBrowserRouter([
  {
    path: ROUTES.home,
    element: <RootLayout />,
    children: [
      { index: true, element: <ShopPage /> },
      { path: ROUTES.productDetail, element: <ProductDetailPage /> },
      { path: ROUTES.cart, element: <CartPage /> },
      { path: ROUTES.wishlist, element: <WishlistPage /> },
      { path: ROUTES.about, element: <AboutPage /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
