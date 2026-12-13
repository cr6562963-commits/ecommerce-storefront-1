import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import useCart from '../hooks/useCart'
import formatPrice from '../utils/formatPrice'

export default function Cart() {
  const { cartItems, totalItems, grandTotal, clearCart } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="status">
        <div className="big-icon" aria-hidden="true">
          🛒
        </div>
        <h1>Your cart is empty</h1>
        <p>Looks like you haven&apos;t added anything yet.</p>
        <Link to="/" className="btn">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <>
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <ul className="cart-list">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>
        <aside className="summary">
          <h2>Order Summary</h2>
          <p>
            <span>Items</span>
            <span>{totalItems}</span>
          </p>
          <p className="grand-total">
            <span>Grand total</span>
            <span>{formatPrice(grandTotal)}</span>
          </p>
          <button type="button" className="btn btn-outline" onClick={clearCart}>
            Clear Cart
          </button>
          <Link to="/">Continue Shopping</Link>
        </aside>
      </div>
    </>
  )
}
