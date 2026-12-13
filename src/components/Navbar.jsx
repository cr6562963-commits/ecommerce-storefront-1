import { Link, NavLink } from 'react-router-dom'
import useCart from '../hooks/useCart'

export default function Navbar() {
  const { totalItems } = useCart()

  return (
    <header className="navbar">
      <nav className="container navbar-inner">
        <Link to="/" className="logo">
          Shop<span>Nest</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/cart">
            Cart
            <span className="badge" aria-label={`${totalItems} items in cart`}>
              {totalItems}
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
