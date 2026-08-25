import { Link } from 'react-router-dom'

const socialLinks = [
  'Facebook',
  'Instagram',
  'LinkedIn',
  'YouTube',
  'TikTok',
]

export default function Footer() {
  return (
    <footer className="footer">
      <strong>CALLA LILY</strong>
      <p className="tagline">Everyday care, made beautifully simple.</p>

      <div className="footer-links">
        <div className="footer-col">
          <h4>SHOP</h4>
          <ul>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/products">Handmade Soap</Link></li>
            <li><Link to="/products">Bath &amp; Body</Link></li>
            <li><Link to="/products">Gift Sets</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>SUPPORT</h4>
          <ul>
            <li><Link to="/tracking">Track Order</Link></li>
            <li><Link to="/account">My Account</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>ABOUT US</h4>
          <ul>
            <li><a href="#story">Our Story</a></li>
            <li><a href="#ingredients">Ingredients</a></li>
            <li><a href="#sustainability">Sustainability</a></li>
            <li><Link to="/admin">Admin Portal</Link></li>
          </ul>
        </div>
      </div>

      <ul className="social-links">
        {socialLinks.map((s) => (
          <li key={s}>
            <a href={`https://www.${s.toLowerCase()}.com/`} target="_blank" rel="noreferrer">
              {s}
            </a>
          </li>
        ))}
      </ul>

      <div className="copyright">&copy; 2026 Calla Lily Thailand</div>
    </footer>
  )
}
