export default function Rating({ rating }) {
  if (!rating) return null

  return (
    <p className="rating">
      <span aria-hidden="true">★</span> {rating.rate} / 5
      <span className="muted"> ({rating.count} reviews)</span>
    </p>
  )
}
