import { useEffect, useState } from 'react'
import useCart from '../hooks/useCart'

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return undefined
    const timer = setTimeout(() => setAdded(false), 1200)
    return () => clearTimeout(timer)
  }, [added])

  const handleClick = () => {
    addToCart(product)
    setAdded(true)
  }

  return (
    <button type="button" className="btn add-btn" onClick={handleClick}>
      {added ? 'Added ✓' : 'Add to Cart'}
    </button>
  )
}
