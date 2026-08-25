import { Link } from 'react-router-dom'
import { products, initialOrders, initialCustomers, formatBaht } from '../../data/products'

const statusClass = {
  delivered: 'status-delivered',
  shipped: 'status-shipped',
  paid: 'status-paid',
  pending: 'status-pending',
  cancelled: 'status-cancelled',
}

export default function Dashboard() {
  const revenue = initialOrders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0)

  const stats = [
    { label: 'Total Revenue', value: formatBaht(revenue) },
    { label: 'Orders', value: initialOrders.length },
    { label: 'Products', value: products.length },
    { label: 'Customers', value: initialCustomers.length },
  ]

  return (
    <>
      <h1>Dashboard</h1>

      <div className="cards">
        {stats.map((s) => (
          <div className="card" key={s.label}>
            <p className="label">{s.label}</p>
            <p className="value">{s.value}</p>
          </div>
        ))}
      </div>

      <h2>Recent Orders</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {initialOrders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.customer}</td>
              <td>{formatBaht(o.total)}</td>
              <td>
                <span className={`status ${statusClass[o.status]}`}>{o.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Products</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{formatBaht(p.price)}</td>
              <td>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Link to="/admin/products" className="text-link">
        MANAGE PRODUCTS →
      </Link>
    </>
  )
}
