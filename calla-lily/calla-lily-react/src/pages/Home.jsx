import { Link } from 'react-router-dom'
import { products, formatBaht } from '../data/products'

const featured = products.slice(0, 3)

export default function Home() {
  return (
    <section className="home">
      <div className="hero">
        <p className="cl-eyebrow">HANDMADE SOAP · THAILAND</p>
        <h1>
          Everyday care,
          <br />
          made beautifully simple.
        </h1>
        <p className="hero-sub">
          Natural handmade soaps crafted in small batches with calla lily extracts
          and 100% plant-based ingredients.
        </p>
        <Link to="/products" className="btn-hero">
          SHOP NOW
        </Link>
      </div>

      <div className="feature-strip">
        <div>🌿 100% Natural</div>
        <div>🐇 Cruelty Free</div>
        <div>🇹🇭 Made in Thailand</div>
        <div>📦 Free Returns</div>
      </div>

      <h2 className="section-title">Featured Products</h2>
      <div className="featured-grid">
        {featured.map((p) => (
          <Link to={`/product/${p.id}`} key={p.id} className="featured-card">
            <img src={p.image} alt={p.name} />
            <span>{p.category}</span>
            <strong>{p.name}</strong>
            <em>{formatBaht(p.price)}</em>
          </Link>
        ))}
      </div>

      <div className="about-band" id="about">
        <p className="cl-eyebrow">ABOUT US</p>
        <h2>Gentle on you. Kind to the earth.</h2>
        <p>
          Every Calla Lily bar is handcrafted in small batches using natural oils
          and plant-based ingredients — gentle on all skin types and wrapped in
          recyclable packaging.
        </p>
        <Link to="/products" className="text-link">
          DISCOVER OUR PRODUCTS →
        </Link>
      </div>
    </section>
  )
}
