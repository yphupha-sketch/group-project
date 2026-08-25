import { Link } from 'react-router-dom'
import ProgressTracker from '../components/ProgressTracker'
import { formatBaht } from '../data/products'
import { useCart } from '../context/CartContext'

const demoOrder = {
  id: '#CL240821',
  items: [{ name: 'Calla Lily Moisture Soap', variant: 'Lavender · 100 g', quantity: 2, price: 295 }],
  total: 590,
  arrival: '24 August 2026',
  address: ['Firstname Lastname', '123 ถนนสุขุมวิท', 'กรุงเทพมหานคร 10260', 'Thailand'],
  carrier: 'Flash Express',
  trackingNumber: 'TH1234567890',
  steps: [
    { label: 'ORDERED', date: '21 Aug', done: true },
    { label: 'PACKED', date: '21 Aug', done: true },
    { label: 'SHIPPED', date: '22 Aug', current: true },
    { label: 'DELIVERED', date: 'Estimated 24 Aug' },
  ],
}

export default function Tracking() {
  const { orders } = useCart()
  const latest = orders[0]

  const order = latest
    ? {
        ...demoOrder,
        id: latest.id,
        items: latest.items,
        total: latest.total,
        steps: [
          { label: 'ORDERED', date: latest.date, done: true },
          { label: 'PACKED', date: latest.date, current: true },
          { label: 'SHIPPED' },
          { label: 'DELIVERED' },
        ],
      }
    : demoOrder

  return (
    <section className="cl-container tracking-container">
      <header className="tracking-hero">
        <p className="cl-eyebrow">ORDER {order.id}</p>
        <h1>It&rsquo;s on the way.</h1>
        <p>
          Your order is expected to arrive <strong>{order.arrival}</strong>
        </p>
      </header>

      <ProgressTracker size="large" steps={order.steps} />

      <section className="tracking-product">
        <div className="product-placeholder">
          CALLA
          <br />
          LILY
        </div>

        <div className="tracking-product-info">
          <p className="cl-eyebrow">YOUR ORDER</p>
          <h2>{order.items[0]?.name ?? 'Calla Lily Soap'}</h2>
          <p className="cl-muted">{order.items[0]?.variant ?? `${order.items.length} item(s)`}</p>
          <p className="quantity">Quantity {order.items[0]?.quantity ?? 1}</p>
        </div>

        <strong className="product-price">{formatBaht(order.total)}</strong>
      </section>

      <div className="tracking-details">
        <section>
          <p className="cl-eyebrow">DELIVERY TO</p>
          <h3>{latest ? latest.customer : order.address[0]}</h3>
          <p className="cl-muted">
            {(latest?.address ?? order.address.slice(1)).map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </p>
        </section>

        <section>
          <p className="cl-eyebrow">SHIPPING WITH</p>
          <h3>{order.carrier}</h3>
          <p className="cl-muted">Tracking number</p>
          <strong>{latest?.trackingNumber ?? order.trackingNumber}</strong>
        </section>
      </div>

      <section className="tracking-help">
        <div>
          <p className="cl-eyebrow">NEED HELP?</p>
          <h2>Questions about your order?</h2>
        </div>
        <Link to="/account" className="cl-outline-btn as-link">
          CONTACT US
        </Link>
      </section>
    </section>
  )
}
