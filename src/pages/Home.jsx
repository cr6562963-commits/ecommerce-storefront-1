import { useSearchParams } from 'react-router-dom'
import CategoryFilter from '../components/CategoryFilter'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import SortFilter from '../components/SortFilter'
import useProducts from '../hooks/useProducts'

export default function Home() {
  // Filters live in the URL so they survive going to a product and back
  const [params, setParams] = useSearchParams()
  const search = params.get('search') ?? ''
  const category = params.get('category') ?? 'all'
  const sort = params.get('sort') ?? 'default'

  const { products, loading, error, retry } = useProducts(category)

  const updateParam = (name, value) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(name, value)
        else next.delete(name)
        return next
      },
      { replace: true },
    )
  }

  const query = search.trim().toLowerCase()
  // filter() returns a new array, so sort() does not change the fetched data
  const visibleProducts = products
    .filter((product) => product.title.toLowerCase().includes(query))
    .sort((a, b) => {
      if (sort === 'asc') return a.price - b.price
      if (sort === 'desc') return b.price - a.price
      return 0
    })

  const renderProducts = () => {
    if (loading) return <Loader text="Loading products..." cards={8} />
    if (error) {
      return (
        <ErrorMessage
          message="We couldn't load the products. Check your connection and try again."
          onRetry={retry}
        />
      )
    }
    if (visibleProducts.length === 0) {
      return (
        <div className="status">
          <p>No products match your search.</p>
          <button type="button" className="btn" onClick={() => setParams({}, { replace: true })}>
            Clear filters
          </button>
        </div>
      )
    }
    return (
      <div className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    )
  }

  return (
    <>
      <section className="hero">
        <p className="eyebrow">New season picks</p>
        <h1>Everything you love, in one place</h1>
        <p>Clothing, jewellery and electronics. Search, compare and add to your cart.</p>
        <a href="#products" className="btn">
          Shop now
        </a>
      </section>
      <section id="products" className="filters" aria-label="Product filters">
        <div className="toolbar">
          <SearchBar value={search} onChange={(value) => updateParam('search', value)} />
          <SortFilter
            value={sort}
            onChange={(value) => updateParam('sort', value === 'default' ? '' : value)}
          />
        </div>
        <CategoryFilter
          value={category}
          onChange={(value) => updateParam('category', value === 'all' ? '' : value)}
        />
      </section>
      {!loading && !error && (
        <p className="result-count" aria-live="polite">
          Showing {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
        </p>
      )}
      {renderProducts()}
    </>
  )
}
