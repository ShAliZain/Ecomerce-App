import { NavLink, Outlet } from 'react-router-dom'
import { useCart } from '@/hooks/useCart'
import { useTheme } from '@/hooks/useTheme'
import { useWishlist } from '@/hooks/useWishlist'
import { ROUTES } from '@/constants/routes'
import './RootLayout.css'

function CartNavLink() {
  const { itemCount } = useCart()
  return (
    <NavLink
      to={ROUTES.cart}
      className={({ isActive }) =>
        isActive ? 'nav-link nav-link--cart active' : 'nav-link nav-link--cart'
      }
    >
      <span className="nav-link__icon" aria-hidden="true">
        🛒
      </span>
      Cart
      {itemCount > 0 && (
        <span className="nav-link__badge" aria-label={`${itemCount} items`}>
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </NavLink>
  )
}

export function RootLayout() {
  const { toggleTheme, isDark } = useTheme()
  const { count } = useWishlist()

  return (
    <div className="root-layout">
      <header className="app-header">
        <NavLink to={ROUTES.home} className="app-brand" end>
          <span className="app-brand__mark" aria-hidden="true" />
          <span className="app-brand__text">
            <span className="app-brand__name">Luma</span>
            <span className="app-brand__tagline">Shop</span>
          </span>
        </NavLink>
        <nav className="app-nav" aria-label="Main">
          <NavLink
            to={ROUTES.home}
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Browse
          </NavLink>
          <CartNavLink />
          <NavLink
            to={ROUTES.wishlist}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Wishlist {count > 0 ? `(${count})` : ''}
          </NavLink>
          <NavLink
            to={ROUTES.about}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            About
          </NavLink>
          <button type="button" className="theme-toggle" onClick={toggleTheme}>
            {isDark ? 'Light' : 'Dark'}
          </button>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
