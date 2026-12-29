/** A horizontal bar filled to `value` percent. */
export default function Meter({ label, value }) {
  return (
    <div
      className="meter"
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ '--value': `${value}%` }}
    >
      <span />
    </div>
  )
}
