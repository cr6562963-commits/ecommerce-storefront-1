export default function Loader({ text = 'Loading...', cards = 0 }) {
  return (
    <div role="status">
      <div className="loader-label">
        <div className="spinner" />
        <p>{text}</p>
      </div>
      {cards > 0 && (
        <div className="product-grid" aria-hidden="true">
          {Array.from({ length: cards }, (_, index) => (
            <div key={index} className="skeleton" />
          ))}
        </div>
      )}
    </div>
  )
}
