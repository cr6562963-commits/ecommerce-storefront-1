export default function SearchBar({ value, onChange }) {
  return (
    <label className="field">
      <span>Search</span>
      <input
        type="search"
        placeholder="Search products by title"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}
