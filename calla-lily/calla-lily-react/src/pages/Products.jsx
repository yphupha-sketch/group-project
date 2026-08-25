import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

const PAGE_SIZE = 6

const sortOptions = [
  { value: 'az', label: 'Name: A–Z' },
  { value: 'za', label: 'Name: Z–A' },
  { value: 'price-desc', label: 'Price: Highest–Lowest' },
  { value: 'price-asc', label: 'Price: Lowest–Highest' },
]

export default function Products() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('az')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let list = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase().trim())
    )
    if (category !== 'All') list = list.filter((p) => p.category === category)

    switch (sort) {
      case 'za':
        list = [...list].sort((a, b) => b.name.localeCompare(a.name))
        break
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      default:
        list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    return list
  }, [search, category, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const goTo = (p) => setPage(Math.min(Math.max(1, p), totalPages))

  return (
    <section className="products-page">
      <h2 className="page-title">Our Products</h2>

      <div className="filter-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
          <button type="button" aria-label="Search">🔍</button>
        </div>

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value)
            setPage(1)
          }}
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <p className="result-count">
        {filtered.length} product{filtered.length !== 1 && 's'} found
      </p>

      <div className="product-card-container">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {visible.length === 0 && <p className="empty-note">No products match your search.</p>}
      </div>

      {totalPages > 1 && (
        <nav className="pagination">
          <button disabled={current === 1} onClick={() => goTo(current - 1)}>
            « Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) =>
            n === current ? (
              <span key={n} className="page-active">
                {n}
              </span>
            ) : (
              <button key={n} onClick={() => goTo(n)}>
                {n}
              </button>
            )
          )}
          <button disabled={current === totalPages} onClick={() => goTo(current + 1)}>
            Next »
          </button>
        </nav>
      )}
    </section>
  )
}
