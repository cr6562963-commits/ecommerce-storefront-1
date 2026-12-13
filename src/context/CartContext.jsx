import { useEffect, useState } from 'react'
import { CartContext } from './cart-context'

const STORAGE_KEY = 'storefront-cart'

const isValidItem = (item) =>
  Number.isInteger(item?.id) &&
  typeof item.title === 'string' &&
  typeof item.image === 'string' &&
  Number.isFinite(item.price) &&
  Number.isInteger(item.quantity) &&
  item.quantity > 0

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(stored) ? stored.filter(isValidItem) : []
  } catch {
    return []
  }
}

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems))
    } catch {
      // Storage can be full or blocked; the cart still works in memory
    }
  }, [cartItems])

  const changeQuantity = (id, amount) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item,
      ),
    )
  }

  const addToCart = ({ id, title, price, image }) => {
    setCartItems((items) =>
      items.some((item) => item.id === id)
        ? items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...items, { id, title, price, image, quantity: 1 }],
    )
  }

  const value = {
    cartItems,
    addToCart,
    increaseQuantity: (id) => changeQuantity(id, 1),
    decreaseQuantity: (id) => changeQuantity(id, -1),
    removeFromCart: (id) =>
      setCartItems((items) => items.filter((item) => item.id !== id)),
    clearCart: () => setCartItems([]),
    totalItems: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    grandTotal: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
