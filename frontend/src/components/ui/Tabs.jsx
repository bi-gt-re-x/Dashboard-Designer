import { useId } from 'react'

/** The tab bar only; the parent decides what to show for `value`. */
export default function Tabs({ label, tabs, value, onChange }) {
  const name = useId()

  return (
    <fieldset className="tabs">
      <legend className="visually-hidden">{label}</legend>
      {tabs.map((tab) => (
        <label key={tab} className="tabs__tab">
          <input
            className="visually-hidden"
            type="radio"
            name={name}
            checked={value === tab}
            onChange={() => onChange(tab)}
          />
          {tab}
        </label>
      ))}
    </fieldset>
  )
}
