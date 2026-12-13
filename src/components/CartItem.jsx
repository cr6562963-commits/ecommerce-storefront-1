import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'
import formatPrice from '../utils/formatPrice'

export default function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart()

  return (
    <li className="cart-item">
      <img src={item.image} alt={item.title} />
      <div>
        <Link to={`/product/${item.id}`} className="cart-title">
          {item.title}
        </Link>
        <p className="muted">{formatPrice(item.price)} each</p>
        <div className="quantity">
          <button
            type="button"
            onClick={() => decreaseQuantity(item.id)}
            disabled={item.quantity === 1}
            aria-label={`Decrease quantity of ${item.title}`}
          >
            −
          </button>
          <span>{item.quantity}</span>
          <button
            type="button"
            onClick={() => increaseQuantity(item.id)}
            aria-label={`Increase quantity of ${item.title}`}
          >
            +
          </button>
          <button type="button" className="link-btn" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      </div>
      <p className="price item-total">{formatPrice(item.price * item.quantity)}</p>
    </li>
  )
}
