import { useCallback, useEffect, useState } from 'react'
import { ProductCard } from '@/components/shop/ProductCard'
import { useWishlist } from '@/hooks/useWishlist'
import {
  fetchCategories,
  fetchProducts,
  fetchProductsByCategory,
} from '@/api/shop'
import { ApiError } from '@/services/api'
import './ShopPage.css'

function SkeletonGrid() {
  return (
    <ul className="shop-page__grid shop-page__grid--skeleton" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => (
        <li key={i}>
          <div className="product-skeleton">
            <div className="product-skeleton__image" />
            <div className="product-skeleton__line product-skeleton__line--title" />
            <div className="product-skeleton__line product-skeleton__line--short" />
          </div>
        </li>
      ))}
    </ul>
  )
}

function ShopPage() {
  const { items: wishlistItems } = useWishlist()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [page, setPage] = useState(1)
  const [wishlistOnly, setWishlistOnly] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const pageSize = 8

  useEffect(() => {
    void fetchCategories()
      .then(setCategories)
      .catch(() => {
        /* categories optional for grid */
      })
  }, [])

  const loadProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const prods = category
        ? await fetchProductsByCategory(category)
        : await fetchProducts()
      setProducts(prods)
    } catch (e) {
      const msg =
        e instanceof ApiError
          ? `Request failed (${e.status}). Try again.`
          : 'Something went wrong. Check your connection.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [category])

  useEffect(() => {
    void loadProducts()
  }, [loadProducts])

  useEffect(() => {
    setPage(1)
  }, [category, search, sort, wishlistOnly])

  const wishlistIds = new Set(wishlistItems.map((item) => item.id))
  let visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.trim().toLowerCase()),
  )

  if (wishlistOnly) {
    visibleProducts = visibleProducts.filter((p) => wishlistIds.has(p.id))
  }

  if (sort === 'price-asc') {
    visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price)
  } else if (sort === 'price-desc') {
    visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price)
  } else if (sort === 'rating') {
    visibleProducts = [...visibleProducts].sort(
      (a, b) => b.rating.rate - a.rating.rate,
    )
  }

  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const pagedProducts = visibleProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  return (
    <div className="shop-page">
      <section className="shop-hero" aria-labelledby="shop-hero-title">
        <div className="shop-hero__content">
          <p className="shop-hero__eyebrow">Curated picks · Live API</p>
          <h1 id="shop-hero-title" className="shop-hero__title">
            Find something you&apos;ll love
          </h1>
          <p className="shop-hero__subtitle">
            Real product photos and prices from Fake Store API — filter by category,
            open a product, and add it to your cart.
          </p>
          <div className="shop-hero__chips">
            <span className="shop-hero__chip">Fast load</span>
            <span className="shop-hero__chip">HTTPS images</span>
            <span className="shop-hero__chip">Responsive</span>
          </div>
        </div>
      </section>

      <div className="shop-toolbar">
        <div className="shop-toolbar__inner">
          <label htmlFor="category" className="shop-toolbar__label">
            Category
          </label>
          <div className="shop-toolbar__controls">
            <select
              id="category"
              className="shop-toolbar__select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="">All products</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="search"
              className="shop-toolbar__search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />
            <select
              className="shop-toolbar__select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="rating">Top rated</option>
            </select>
            <button
              type="button"
              className="shop-toolbar__wishlist"
              onClick={() => setWishlistOnly((prev) => !prev)}
            >
              {wishlistOnly ? 'All Items' : 'Wishlist Only'}
            </button>
            <button
              type="button"
              className="shop-toolbar__refresh"
              onClick={() => void loadProducts()}
            >
              <span aria-hidden="true">↻</span> Refresh
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="shop-page__loading">
          <p className="shop-page__loading-text">Loading products…</p>
          <SkeletonGrid />
        </div>
      )}

      {error && (
        <div className="shop-page__alert" role="alert">
          <span className="shop-page__alert-icon" aria-hidden="true">
            !
          </span>
          <p>{error}</p>
          <button
            type="button"
            className="shop-page__alert-btn"
            onClick={() => void loadProducts()}
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="shop-page__count">
            Showing <strong>{visibleProducts.length}</strong> products
            {category ? (
              <>
                {' '}
                in <strong>{category}</strong>
              </>
            ) : null}
          </p>
          <ul className="shop-page__grid">
            {pagedProducts.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
          <div className="shop-page__pagination">
            <button
              type="button"
              className="shop-page__page-btn"
              disabled={currentPage <= 1}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            >
              Previous
            </button>
            <p className="shop-page__page-text">
              Page {currentPage} / {totalPages}
            </p>
            <button
              type="button"
              className="shop-page__page-btn"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default ShopPage
