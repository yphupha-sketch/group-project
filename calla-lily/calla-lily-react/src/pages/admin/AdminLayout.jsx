import { NavLink, Link, Outlet } from 'react-router-dom'

export default function AdminLayout() {
  return (
    <div className="admin">
      <nav className="admin-navbar">
        <Link to="/" className="brand">
          CALLA LILY ADMIN
        </Link>
        <nav>
          <NavLink to="/">View Store</NavLink>
        </nav>
      </nav>

      <div className="layout">
        <aside className="sidebar">
          <NavLink to="/admin" end>
            Dashboard
          </NavLink>
          <NavLink to="/admin/products">Products</NavLink>
          <NavLink to="/admin/orders">Orders</NavLink>
          <NavLink to="/admin/customers">Customers</NavLink>
        </aside>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
