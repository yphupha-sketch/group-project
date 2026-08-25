import { Link } from 'react-router-dom'
import { initialOrders, initialCustomers, orderStatuses, formatBaht } from '../../data/products'

const statusClass = {
  delivered: 'status-delivered',
  shipped: 'status-shipped',
  paid: 'status-paid',
  pending: 'status-pending',
  cancelled: 'status-cancelled',
}

export default function AdminOrders() {
  return (
    <>
      <h1>Manage Orders</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {initialOrders.map((o) => {
            const customer = initialCustomers.find((c) => c.id === o.customerId)
            return (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{customer?.name ?? o.customer}</td>
                <td>{o.date}</td>
                <td>{formatBaht(o.total)}</td>
                <td>
                  <span className={`status ${statusClass[o.status]}`}>{o.status}</span>
                </td>
                <td>
                  <Link to="/admin/customers" className="outline btn-small as-btn">
                    View
                  </Link>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <p className="cl-muted" style={{ marginTop: 16 }}>
        Statuses: {orderStatuses.join(' · ')}
      </p>
    </>
  )
}
