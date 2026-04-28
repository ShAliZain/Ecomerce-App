import { Link } from 'react-router-dom'
import { productUrl } from '@/constants/routes'
import { useWishlist } from '@/hooks/useWishlist'
import './ProductCard.css'

export function ProductCard({ product }) {
  const { isWishlisted, toggleItem } = useWishlist()
  const active = isWishlisted(product.id)

  return (
    <article className="product-card">
      <button
        type="button"
        className={`product-card__fav ${active ? 'active' : ''}`}
        onClick={() => toggleItem(product)}
        aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        {active ? '♥' : '♡'}
      </button>
      <Link to={productUrl(product.id)} className="product-card__link">
        <span className="product-card__category">{product.category}</span>
        <div className="product-card__image-wrap">
          <img
            src={product.image}
            alt=""
            className="product-card__image"
            loading="lazy"
            decoding="async"
          />
          <span className="product-card__hover-cta">
            View details <span aria-hidden="true">→</span>
          </span>
        </div>
        <h2 className="product-card__title">{product.title}</h2>
        <p className="product-card__meta">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          <span
            className="product-card__rating"
            aria-label={`Rating ${product.rating.rate} out of 5, ${product.rating.count} reviews`}
          >
            <span className="product-card__star" aria-hidden="true">
              ★
            </span>
            {product.rating.rate.toFixed(1)}
          </span>
        </p>
      </Link>
    </article>
  )
}
