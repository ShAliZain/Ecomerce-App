import { Link } from 'react-router-dom'
import { productUrl } from '@/constants/routes'
import { useWishlist } from '@/hooks/useWishlist'
import './WishlistPage.css'

function WishlistPage() {
  const { items, clearWishlist } = useWishlist()

  if (items.length === 0) {
    return (
      <section className="wishlist-page">
        <h1 className="wishlist-page__title">Wishlist</h1>
        <p className="wishlist-page__empty">
          No favorites yet. Add products from the shop.
        </p>
      </section>
    )
  }

  return (
    <section className="wishlist-page">
      <header className="wishlist-page__header">
        <h1 className="wishlist-page__title">Wishlist ({items.length})</h1>
        <button
          type="button"
          className="wishlist-page__clear"
          onClick={clearWishlist}
        >
          Clear
        </button>
      </header>

      <ul className="wishlist-page__grid">
        {items.map((product) => (
          <li key={product.id}>
            <Link to={productUrl(product.id)} className="wishlist-page__item">
              <img
                src={product.image}
                alt=""
                className="wishlist-page__img"
                loading="lazy"
              />
              <p className="wishlist-page__name">{product.title}</p>
              <p className="wishlist-page__price">${product.price.toFixed(2)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default WishlistPage
