import { Search } from 'lucide-react'

/** onChange receives the text. */
export default function SearchInput({ label, value, onChange }) {
  return (
    <label className="search">
      <Search className="icon" aria-hidden="true" />
      <input
        className="input"
        type="search"
        placeholder={label}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}
