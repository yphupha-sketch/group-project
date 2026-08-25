import { Link, useNavigate } from 'react-router-dom'
import { formatBaht } from '../data/products'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cartItems, cartCount, subtotal, updateQuantity, removeFromCart } = useCart()
  const navigate = useNavigate()

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="page-header">
          <h1>Your Shopping Cart</h1>
          <p className="cl-muted">Your cart is currently empty.</p>
        </div>
        <Link to="/products" className="btn-hero small">
          CONTINUE SHOPPING
        </Link>
      </section>
    )
  }

  return (
    <section className="cart-page">
      <div className="page-header">
        <h1>Your Shopping Cart</h1>
        <p className="cl-muted">
          {cartCount} item{cartCount !== 1 && 's'}
        </p>
      </div>

      <div className="cart-layout">
        <section className="cart-items">
          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h2>{item.name}</h2>
                <p className="brand">{item.brand ?? 'Calla Lily'}</p>
                <p className="size">{formatBaht(item.price)} each</p>
              </div>

              <div className="quantity-controls">
                <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              <div className="item-price">{formatBaht(item.price * item.quantity)}</div>

              <button className="remove-button" type="button" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </article>
          ))}
        </section>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatBaht(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="summary-row">
            <span>Discount</span>
            <span>{formatBaht(0)}</span>
          </div>

          <hr />

          <div className="summary-total">
            <span>Total</span>
            <strong>{formatBaht(subtotal)}</strong>
          </div>

          <button className="checkout-button" type="button" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>

          <Link to="/products" className="text-link center">
            ← CONTINUE SHOPPING
          </Link>
        </aside>
      </div>
    </section>
  )
}
