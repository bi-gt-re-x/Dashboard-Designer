import { useId } from 'react'

export default function Toggle({ label, ...props }) {
  const id = useId()

  return (
    <div className="field__row">
      <label htmlFor={id}>{label}</label>
      <input id={id} className="switch" type="checkbox" role="switch" {...props} />
    </div>
  )
}
