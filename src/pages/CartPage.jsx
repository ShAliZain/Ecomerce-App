import { Link } from 'react-router-dom'
import { useCart } from '@/hooks/useCart'
import { productUrl } from '@/constants/routes'
import './CartPage.css'

function CartPage() {
  const { lines, setQuantity, removeLine, subtotal, clear, itemCount } = useCart()

  if (itemCount === 0) {
    return (
      <div className="cart-page">
        <h1 className="cart-page__title">Your cart</h1>
        <div className="cart-page__empty-wrap">
          <p className="cart-page__empty-icon" aria-hidden="true">
            🛍️
          </p>
          <p className="cart-page__empty">Nothing here yet</p>
          <p className="cart-page__empty-hint">
            Browse the shop and tap a product to add it — your picks will show up
            here.
          </p>
          <Link to="/" className="cart-page__link">
            Start shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <header className="cart-page__header">
        <h1 className="cart-page__title">Cart</h1>
        <button type="button" className="cart-page__clear" onClick={clear}>
          Clear cart
        </button>
      </header>
      <ul className="cart-page__lines">
        {lines.map(({ product, quantity }) => (
          <li key={product.id} className="cart-page__line">
            <Link to={productUrl(product.id)} className="cart-page__thumb-wrap">
              <img
                src={product.image}
                alt=""
                className="cart-page__thumb"
                loading="lazy"
              />
            </Link>
            <div className="cart-page__line-body">
              <Link to={productUrl(product.id)} className="cart-page__line-title">
                {product.title}
              </Link>
              <p className="cart-page__line-price">
                ${product.price.toFixed(2)} each
              </p>
              <div className="cart-page__qty">
                <label
                  htmlFor={`qty-${product.id}`}
                  className="cart-page__qty-label"
                >
                  Qty
                </label>
                <input
                  id={`qty-${product.id}`}
                  type="number"
                  min={1}
                  className="cart-page__qty-input"
                  value={quantity}
                  onChange={(e) => {
                    const n = Number.parseInt(e.target.value, 10)
                    if (Number.isFinite(n)) setQuantity(product.id, n)
                  }}
                />
                <button
                  type="button"
                  className="cart-page__remove"
                  onClick={() => removeLine(product.id)}
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="cart-page__line-sub">
              ${(product.price * quantity).toFixed(2)}
            </p>
          </li>
        ))}
      </ul>
      <footer className="cart-page__footer">
        <p className="cart-page__subtotal">
          Subtotal <strong>${subtotal.toFixed(2)}</strong>
        </p>
        <p className="cart-page__note">Checkout is not wired — demo cart only.</p>
        <Link to="/" className="cart-page__link">
          Continue shopping
        </Link>
      </footer>
    </div>
  )
}

export default CartPage
