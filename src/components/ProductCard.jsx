import { Link } from 'react-router-dom'
import AddToCartButton from './AddToCartButton'
import Rating from './Rating'
import formatPrice from '../utils/formatPrice'

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <div className="card-image">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <p className="category">{product.category}</p>
      <h2 className="card-title">
        <Link to={`/product/${product.id}`} className="card-link">
          {product.title}
        </Link>
      </h2>
      <Rating rating={product.rating} />
      <p className="price">{formatPrice(product.price)}</p>
      <AddToCartButton product={product} />
    </article>
  )
}
