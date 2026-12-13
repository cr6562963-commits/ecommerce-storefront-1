import useFetch from '../hooks/useFetch'
import { getCategories } from '../services/api'

const fetchCategories = (_, signal) => getCategories(signal)

export default function CategoryFilter({ value, onChange }) {
  const { data, error, retry } = useFetch(fetchCategories)
  const categories = ['all', ...(data ?? [])]

  return (
    <div className="chips" role="group" aria-label="Filter by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={category === value ? 'chip active' : 'chip'}
          aria-pressed={category === value}
          onClick={() => onChange(category)}
        >
          {category === 'all' ? 'All Categories' : category}
        </button>
      ))}
      {error && (
        <button type="button" className="link-btn" onClick={retry}>
          Categories failed to load. Retry
        </button>
      )}
    </div>
  )
}
