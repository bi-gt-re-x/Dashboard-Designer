/** Shows `text` on hover or keyboard focus. The control inside still needs its own label. */
export default function Tooltip({ text, children }) {
  return (
    <span className="tooltip">
      {children}
      <span className="tooltip__text" aria-hidden="true">
        {text}
      </span>
    </span>
  )
}
