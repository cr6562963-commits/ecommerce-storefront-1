import { useLocation, useNavigate, useParams } from 'react-router-dom'
import AddToCartButton from '../components/AddToCartButton'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import Rating from '../components/Rating'
import useFetch from '../hooks/useFetch'
import { getProductById } from '../services/api'
import formatPrice from '../utils/formatPrice'

const fetchProduct = (id, signal) =>
  /^[1-9]\d*$/.test(id) ? getProductById(id, signal) : Promise.resolve(null)

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { data: product, loading, error, retry } = useFetch(fetchProduct, id)

  // key is "default" when the user opened this page directly
  const goBack = () => (location.key === 'default' ? navigate('/') : navigate(-1))

  const renderContent = () => {
    if (loading) return <Loader text="Loading product..." />
    if (error) {
      return <ErrorMessage message="We couldn't load this product." onRetry={retry} />
    }
    if (!product) {
      return (
        <div className="status">
          <h1>Product not found</h1>
          <p>There is no product with the ID “{id}”.</p>
        </div>
      )
    }
    return (
      <article className="details">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="details-info">
          <p className="category">{product.category}</p>
          <h1>{product.title}</h1>
          <Rating rating={product.rating} />
          <p className="price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <AddToCartButton product={product} />
        </div>
      </article>
    )
  }

  return (
    <>
      <button type="button" className="link-btn back" onClick={goBack}>
        ← Back to Products
      </button>
      {renderContent()}
    </>
  )
}
