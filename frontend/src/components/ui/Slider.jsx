import { useId } from 'react'

export default function Slider({ label, value, unit = 'px', ...props }) {
  const id = useId()

  return (
    <div className="field">
      <div className="field__row">
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
        <output className="field__value" htmlFor={id}>
          {value} {unit}
        </output>
      </div>
      <input id={id} className="range" type="range" value={value} {...props} />
    </div>
  )
}
