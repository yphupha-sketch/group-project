import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => load('cl-cart', []))
  const [orders, setOrders] = useState(() => load('cl-orders', []))
  const [user, setUser] = useState(() => load('cl-user', null))

  useEffect(() => localStorage.setItem('cl-cart', JSON.stringify(cartItems)), [cartItems])
  useEffect(() => localStorage.setItem('cl-orders', JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem('cl-user', JSON.stringify(user)), [user])

  const addToCart = (product, quantity = 1) => {
    setCartItems((items) => {
      const existing = items.find((i) => i.id === product.id)
      if (existing) {
        return items.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        )
      }
      return [...items, { ...product, quantity }]
    })
  }

  const removeFromCart = (id) => setCartItems((items) => items.filter((i) => i.id !== id))

  const updateQuantity = (id, quantity) =>
    setCartItems((items) =>
      quantity <= 0
        ? items.filter((i) => i.id !== id)
        : items.map((i) => (i.id === id ? { ...i, quantity } : i))
    )

  const clearCart = () => setCartItems([])

  const placeOrder = (order) => {
    setOrders((prev) => [{ ...order, id: `#CL${Date.now().toString().slice(-6)}` }, ...prev])
    clearCart()
  }

  const login = (email) => setUser({ name: 'User01', email })
  const logout = () => setUser(null)

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      orders,
      placeOrder,
      user,
      login,
      logout,
    }),
    [cartItems, orders, user]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
