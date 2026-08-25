import { useState } from 'react'
import { categories, formatBaht } from '../../data/products'

export default function AdminProducts() {
  const [items, setItems] = useState(() =>
    JSON.parse(localStorage.getItem('cl-admin-products')) ?? [
      { id: 1, name: 'Calla Lily Gold Soap', category: 'Handmade Soap', price: 120, stock: 120 },
      { id: 2, name: 'Calla Lily Classic', category: 'Handmade Soap', price: 90, stock: 80 },
      { id: 3, name: 'Dawn Soap', category: 'Bath & Body', price: 150, stock: 15 },
      { id: 4, name: 'Calla Lily Gift Set', category: 'Gift Set', price: 350, stock: 25 },
    ]
  )
  const [newItem, setNewItem] = useState({ name: '', price: '', stock: '', category: 'Handmade Soap' })
  const [editId, setEditId] = useState(null)
  const [editRow, setEditRow] = useState({})

  const persist = (next) => {
    setItems(next)
    localStorage.setItem('cl-admin-products', JSON.stringify(next))
  }

  const handleAdd = () => {
    if (!newItem.name || !newItem.price) {
      alert('Product name and price are required.')
      return
    }
    const next = {
      id: Math.max(0, ...items.map((i) => i.id)) + 1,
      name: newItem.name,
      category: newItem.category,
      price: Number(newItem.price),
      stock: Number(newItem.stock) || 0,
    }
    persist([...items, next])
    setNewItem({ name: '', price: '', stock: '', category: 'Handmade Soap' })
  }

  const startEdit = (item) => {
    setEditId(item.id)
    setEditRow({ ...item })
  }

  const saveEdit = () => {
    persist(items.map((i) => (i.id === editId ? { ...editRow, price: Number(editRow.price), stock: Number(editRow.stock) } : i)))
    setEditId(null)
  }

  const remove = (id) => persist(items.filter((i) => i.id !== id))

  return (
    <>
      <h1>Manage Products</h1>

      <div className="toolbar-row">
        <input
          type="text"
          placeholder="Product name"
          value={newItem.name}
          onChange={(e) => setNewItem((n) => ({ ...n, name: e.target.value }))}
        />
        <select
          value={newItem.category}
          onChange={(e) => setNewItem((n) => ({ ...n, category: e.target.value }))}
        >
          {categories.filter((c) => c !== 'All').map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Price"
          style={{ width: 90 }}
          value={newItem.price}
          onChange={(e) => setNewItem((n) => ({ ...n, price: e.target.value }))}
        />
        <input
          type="number"
          placeholder="Stock"
          style={{ width: 80 }}
          value={newItem.stock}
          onChange={(e) => setNewItem((n) => ({ ...n, stock: e.target.value }))}
        />
        <button type="button" onClick={handleAdd}>
          Add Product
        </button>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) =>
            editId === item.id ? (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>
                  <input
                    value={editRow.name}
                    onChange={(e) => setEditRow((r) => ({ ...r, name: e.target.value }))}
                  />
                </td>
                <td>{item.category}</td>
                <td>
                  <input
                    type="number"
                    style={{ width: 70 }}
                    value={editRow.price}
                    onChange={(e) => setEditRow((r) => ({ ...r, price: e.target.value }))}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    style={{ width: 60 }}
                    value={editRow.stock}
                    onChange={(e) => setEditRow((r) => ({ ...r, stock: e.target.value }))}
                  />
                </td>
                <td>
                  <button type="button" className="btn-small" onClick={saveEdit}>
                    Save
                  </button>
                  <button type="button" className="outline btn-small" onClick={() => setEditId(null)}>
                    Cancel
                  </button>
                </td>
              </tr>
            ) : (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{formatBaht(item.price)}</td>
                <td>{item.stock}</td>
                <td>
                  <button type="button" className="outline btn-small" onClick={() => startEdit(item)}>
                    Edit
                  </button>{' '}
                  <button type="button" className="btn-small" onClick={() => remove(item.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </>
  )
}
