import { useId } from 'react'

import { cx } from '../../lib/utils.js'

/** A labelled text field. Pass multiline for a textarea. */
export default function Input({ label, multiline = false, className, ...props }) {
  const id = useId()
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <Control
        id={id}
        className={cx('input', className)}
        {...(multiline ? { rows: 3 } : { type: 'text' })}
        {...props}
      />
    </div>
  )
}
