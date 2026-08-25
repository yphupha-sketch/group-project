import { Link } from 'react-router-dom'
import { formatBaht } from '../data/products'

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-img">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{formatBaht(product.price)}</p>
        <div className="product-buttons">
          <Link to={`/product/${product.id}`} className="btn btn-cart">
            Detail
          </Link>
          <Link to={`/product/${product.id}`} className="btn btn-detail">
            View
          </Link>
        </div>
      </div>
    </article>
  )
}
