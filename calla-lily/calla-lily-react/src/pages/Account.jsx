import { Link, useNavigate } from 'react-router-dom'
import ProgressTracker from '../components/ProgressTracker'
import { formatBaht } from '../data/products'
import { useCart } from '../context/CartContext'

const pastOrders = [
  { id: '#CL240810', date: '10 AUG 2026', total: 890, status: 'DELIVERED' },
  { id: '#CL240721', date: '21 JUL 2026', total: 450, status: 'DELIVERED' },
]

export default function Account() {
  const { user, logout, orders } = useCart()
  const navigate = useNavigate()

  const latest = orders[0]

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <section className="cl-container">
      <div className="account-intro">
        <div>
          <p className="cl-eyebrow">MY ACCOUNT</p>
          <h1>Hello, {user?.name ?? 'User01'}.</h1>
          <p className="cl-muted">จัดการข้อมูลและติดตามคำสั่งซื้อของคุณได้ในที่เดียว</p>
        </div>
        <button className="cl-outline-btn" onClick={handleLogout}>
          LOG OUT
        </button>
      </div>

      <section className="latest-order">
        <div className="section-head">
          <div>
            <p className="cl-eyebrow">LATEST ORDER</p>
            <h2>{latest ? 'Thank you for your purchase.' : 'Your order is on the way.'}</h2>
          </div>
          <span className="status-chip">{latest ? 'PAID' : 'IN TRANSIT'}</span>
        </div>

        <div className="latest-order-info">
          <div>
            <span>ORDER</span>
            <strong>{latest?.id ?? '#CL240821'}</strong>
          </div>
          <div>
            <span>ORDER DATE</span>
            <strong>{latest ? latest.date.toUpperCase() : '21 AUG 2026'}</strong>
          </div>
          <div>
            <span>TOTAL</span>
            <strong>{formatBaht(latest?.total ?? 590)}</strong>
          </div>
          <div>
            <span>ARRIVING</span>
            <strong>{latest ? 'WITHIN 3–5 DAYS' : '24 AUG 2026'}</strong>
          </div>
        </div>

        <ProgressTracker
          size="small"
          steps={
            latest
              ? [
                  { label: 'Ordered', done: true },
                  { label: 'Packed', current: true },
                  { label: 'Shipped' },
                  { label: 'Delivered' },
                ]
              : [
                  { label: 'Ordered', done: true },
                  { label: 'Packed', done: true },
                  { label: 'Shipped', current: true },
                  { label: 'Delivered' },
                ]
          }
        />

        <Link to="/tracking" className="text-link">
          TRACK ORDER →
        </Link>
      </section>

      <div className="account-grid">
        <section className="clean-card">
          <div className="section-head">
            <div>
              <p className="cl-eyebrow">PROFILE</p>
              <h2>Personal details</h2>
            </div>
            <button className="link-btn">EDIT</button>
          </div>

          <div className="detail-list">
            <div>
              <span>NAME</span>
              <p>{user ? user.email.split('@')[0] : 'Firstname Lastname'}</p>
            </div>
            <div>
              <span>EMAIL</span>
              <p>{user?.email ?? 'customer@email.com'}</p>
            </div>
            <div>
              <span>PHONE</span>
              <p>08X-XXX-XXXX</p>
            </div>
          </div>
        </section>

        <section className="clean-card">
          <div className="section-head">
            <div>
              <p className="cl-eyebrow">DELIVERY</p>
              <h2>Shipping address</h2>
            </div>
            <button className="link-btn">EDIT</button>
          </div>

          <p className="address-name">{latest?.customer ?? 'Firstname Lastname'}</p>
          <p className="cl-muted address-text">
            {(latest?.address ?? '123 ถนนสุขุมวิท|กรุงเทพมหานคร 10260|Thailand'.split('|')).map(
              (line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              )
            )}
          </p>
        </section>
      </div>

      <section className="order-history">
        <p className="cl-eyebrow">ORDER HISTORY</p>
        <h2>Past orders</h2>

        {orders.map((o) => (
          <div className="order-row" key={o.id}>
            <strong>{o.id}</strong>
            <span>{new Date(o.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}</span>
            <span>{formatBaht(o.total)}</span>
            <span className="delivered">{(o.status ?? '').toUpperCase()}</span>
            <Link to="/tracking">VIEW →</Link>
          </div>
        ))}

        {pastOrders.map((o) => (
          <div className="order-row" key={o.id}>
            <strong>{o.id}</strong>
            <span>{o.date}</span>
            <span>{formatBaht(o.total)}</span>
            <span className="delivered">{o.status}</span>
            <a href="#view">VIEW →</a>
          </div>
        ))}
      </section>
    </section>
  )
}
