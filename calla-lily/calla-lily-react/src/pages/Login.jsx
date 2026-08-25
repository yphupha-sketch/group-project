import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Login() {
  const { login } = useCart()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      alert('Please enter your email and password.')
      return
    }
    login(email)
    navigate('/account')
  }

  return (
    <section className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <p className="cl-eyebrow">WELCOME BACK</p>
        <h1>Sign in</h1>
        <p className="cl-muted">Access your account, orders and tracking.</p>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-hero small full">
          SIGN IN
        </button>

        <p className="cl-muted center">
          New here?{' '}
          <Link to="/products" className="text-link inline">
            START SHOPPING →
          </Link>
        </p>
        <p className="cl-muted center admin-hint">
          Staff?{' '}
          <Link to="/admin" className="text-link inline">
            GO TO ADMIN PORTAL
          </Link>
        </p>
      </form>
    </section>
  )
}
