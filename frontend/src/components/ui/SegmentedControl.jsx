import { useId } from 'react'

import { cx } from '../../lib/utils.js'

/** Pick one of a few options. options: { value, label, icon? }[] */
export default function SegmentedControl({ label, options, value, onChange, className }) {
  const name = useId()

  return (
    <fieldset className={cx('segmented', className)}>
      <legend className="visually-hidden">{label}</legend>
      {options.map(({ value: optionValue, label: text, icon: Icon }) => (
        <label key={optionValue} className="segmented__option" title={Icon && text}>
          <input
            className="visually-hidden"
            type="radio"
            name={name}
            checked={value === optionValue}
            onChange={() => onChange(optionValue)}
          />
          {Icon && <Icon className="icon" aria-hidden="true" />}
          <span className={Icon && 'visually-hidden'}>{text}</span>
        </label>
      ))}
    </fieldset>
  )
}
