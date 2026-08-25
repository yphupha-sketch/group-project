import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatBaht, shippingMethods } from '../data/products'
import { useCart } from '../context/CartContext'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postcode: '',
  shipping: 'standard',
  payment: 'card',
  notes: '',
}

export default function Checkout() {
  const { cartItems, subtotal, placeOrder } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const selectedShipping =
    shippingMethods.find((m) => m.value === form.shipping) ?? shippingMethods[0]
  const total = subtotal + selectedShipping.cost

  const handlePlaceOrder = () => {
    if (!form.name || !form.email || !form.address) {
      alert('Please fill in your name, email and address.')
      return
    }
    placeOrder({
      customer: form.name,
      items: cartItems.map(({ id, name, price, quantity }) => ({
        id,
        name,
        price,
        quantity,
      })),
      total,
      status: 'paid',
      date: new Date().toISOString().slice(0, 10),
      shippingMethod: selectedShipping.label,
      trackingNumber: `TH${Date.now().toString().slice(-10)}`,
      address: [form.address, form.city, form.postcode].filter(Boolean),
    })
    navigate('/tracking')
  }

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="page-header">
          <h1>Checkout</h1>
          <p className="cl-muted">Your cart is empty — add something first.</p>
        </div>
        <Link to="/products" className="btn-hero small">
          SHOP PRODUCTS
        </Link>
      </section>
    )
  }

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <section className="checkout-form">
          <h2>Shipping Information</h2>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input id="name" type="text" placeholder="Your full name" value={form.name} onChange={set('name')} />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input id="phone" type="tel" placeholder="08x-xxx-xxxx" value={form.phone} onChange={set('phone')} />
          </div>
          <div className="form-group">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              rows="3"
              placeholder="Your delivery address"
              value={form.address}
              onChange={set('address')}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input id="city" type="text" value={form.city} onChange={set('city')} />
            </div>
            <div className="form-group">
              <label htmlFor="postcode">Postal Code</label>
              <input id="postcode" type="text" value={form.postcode} onChange={set('postcode')} />
            </div>
          </div>

          <h2>Shipping Method</h2>
          {shippingMethods.map((m) => (
            <label className="radio-option" key={m.value}>
              <input
                type="radio"
                name="shipping"
                value={m.value}
                checked={form.shipping === m.value}
                onChange={set('shipping')}
              />
              <span>
                {m.label}
                <small>{m.detail}</small>
              </span>
            </label>
          ))}

          <h2>Payment Method</h2>
          <label className="radio-option">
            <input
              type="radio"
              name="payment"
              value="card"
              checked={form.payment === 'card'}
              onChange={set('payment')}
            />
            Credit / Debit Card
          </label>
          <label className="radio-option">
            <input
              type="radio"
              name="payment"
              value="bank"
              checked={form.payment === 'bank'}
              onChange={set('payment')}
            />
            Bank Transfer
          </label>

          <div className="form-group">
            <label htmlFor="notes">Order Notes</label>
            <textarea
              id="notes"
              rows="3"
              placeholder="Optional instructions..."
              value={form.notes}
              onChange={set('notes')}
            />
          </div>
        </section>

        <aside className="cart-summary checkout-summary">
          <h2>Your Order</h2>

          {cartItems.map((item) => (
            <div className="summary-product" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <strong>{formatBaht(item.price * item.quantity)}</strong>
            </div>
          ))}

          <hr />

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatBaht(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{formatBaht(selectedShipping.cost)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <strong>{formatBaht(total)}</strong>
          </div>

          <button className="place-order-button" type="button" onClick={handlePlaceOrder}>
            Place Order
          </button>

          <p className="security-message">🔒 Your information is securely processed.</p>
        </aside>
      </div>
    </section>
  )
}
