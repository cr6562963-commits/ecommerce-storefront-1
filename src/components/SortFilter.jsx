export default function SortFilter({ value, onChange }) {
  return (
    <label className="field">
      <span>Sort by</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="default">Featured</option>
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </label>
  )
}
