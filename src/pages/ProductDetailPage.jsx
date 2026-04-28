import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchProduct } from '@/api/shop'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { ApiError } from '@/services/api'
import './ProductDetailPage.css'

function ProductDetailPage() {
  const { productId } = useParams()
  const { addItem } = useCart()
  const { toggleItem, isWishlisted } = useWishlist()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const resolvedId = productId ?? ''
    if (!resolvedId) return
    let cancelled = false
    async function run() {
      setLoading(true)
      setError(null)
      try {
        const p = await fetchProduct(resolvedId)
        if (!cancelled) setProduct(p)
      } catch (e) {
        if (!cancelled) {
          setError(
            e instanceof ApiError
              ? `Could not load product (${e.status}).`
              : 'Could not load product.',
          )
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [productId])

  if (loading) {
    return (
      <div className="product-detail">
        <p className="product-detail__status">Loading…</p>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="product-detail">
        <p
          className="product-detail__status product-detail__status--error"
          role="alert"
        >
          {error ?? 'Product not found.'}
        </p>
        <Link to="/" className="product-detail__back">
          ← Back to shop
        </Link>
      </div>
    )
  }

  return (
    <div className="product-detail">
      <Link to="/" className="product-detail__back">
        ← Back to shop
      </Link>
      <div className="product-detail__layout">
        <div className="product-detail__image-wrap">
          <img
            src={product.image}
            alt=""
            className="product-detail__image"
            decoding="async"
          />
        </div>
        <div className="product-detail__info">
          <p className="product-detail__category">{product.category}</p>
          <h1 className="product-detail__title">{product.title}</h1>
          <p className="product-detail__price">${product.price.toFixed(2)}</p>
          <p className="product-detail__rating">
            ★ {product.rating.rate.toFixed(1)} ({product.rating.count} reviews)
          </p>
          <p className="product-detail__desc">{product.description}</p>
          <button
            type="button"
            className="product-detail__add"
            onClick={() => addItem(product)}
          >
            Add to cart
          </button>
          <button
            type="button"
            className="product-detail__add"
            onClick={() => toggleItem(product)}
          >
            {isWishlisted(product.id) ? 'Remove from wishlist' : 'Save to wishlist'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
