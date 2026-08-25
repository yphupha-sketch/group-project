import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, formatBaht } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)

  const product = products.find((p) => p.id === Number(id))
  if (!product) {
    return (
      <section className="products-page">
        <p className="empty-note">Product not found.</p>
        <Link to="/products" className="text-link">
          ← BACK TO SHOP
        </Link>
      </section>
    )
  }

  const related = products.filter((p) => p.id !== product.id).slice(0, 3)

  const handleAdd = () => {
    addToCart(product, quantity)
    navigate('/cart')
  }

  const handleBuyNow = () => {
    addToCart(product, quantity)
    navigate('/checkout')
  }

  return (
    <section className="products-page">
      <nav className="breadcrumb">
        <Link to="/">Home</Link> <span>&gt;</span>
        <Link to="/products">Products</Link> <span>&gt;</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-detail">
        <div className="product-image-large">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info detail-info">
          <span className="product-category">{product.category}</span>
          <h2 className="product-name">{product.name}</h2>
          <p className="product-price">{formatBaht(product.price)}</p>
          <p className="product-description">{product.description}</p>

          <div className="product-quantity">
            <label htmlFor="qty">Quantity</label>
            <div className="quantity-controls">
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                −
              </button>
              <input id="qty" type="text" value={quantity} readOnly />
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
              >
                +
              </button>
            </div>
          </div>

          <div className="product-buttons">
            <button type="button" className="btn btn-cart" onClick={handleAdd}>
              Add to Cart
            </button>
            <button type="button" className="btn btn-buy" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <div className="product-details-box">
        <h3>Product Details</h3>
        <p>{product.description}</p>
        <ul>
          {product.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>

      <h3 className="related-title">Related Products</h3>
      <div className="product-card-container">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
