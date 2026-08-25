import { initialCustomers } from '../../data/products'

export default function AdminCustomers() {
  return (
    <>
      <h1>Manage Customers</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Total Orders</th>
          </tr>
        </thead>
        <tbody>
          {initialCustomers.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.totalOrders}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
