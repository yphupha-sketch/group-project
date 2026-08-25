import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { cartCount } = useCart()
  const [lang, setLang] = useState('EN')
  const navigate = useNavigate()

  const toggleLang = () => setLang((l) => (l === 'EN' ? 'TH' : 'EN'))

  return (
    <header className="cl-nav">
      <Link to="/" className="cl-logo">
        CALLA LILY
      </Link>

      <nav>
        <NavLink to="/" end>
          HOME
        </NavLink>
        <NavLink to="/products">SHOP</NavLink>
        <NavLink to="/tracking">TRACK ORDER</NavLink>
      </nav>

      <div className="nav-actions">
        <button className="lang-toggle" onClick={toggleLang}>
          TH/{lang === 'TH' ? 'EN' : lang}
        </button>
        <button className="cart-link" onClick={() => navigate('/cart')} aria-label="Shopping cart">
          🛒 CART ({cartCount})
        </button>
      </div>
    </header>
  )
}
