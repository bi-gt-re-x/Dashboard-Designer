import { useNow } from '../../../hooks/useNow.js'
import WidgetHeader from './WidgetHeader.jsx'

export default function CountdownWidget({ widget }) {
  const now = useNow()
  const target = new Date(widget.settings.target)

  if (Number.isNaN(target.getTime())) {
    return (
      <>
        <WidgetHeader title={widget.title} />
        <p className="hint">Choose a date to count down to.</p>
      </>
    )
  }

  const seconds = Math.max(0, Math.floor((target - now) / 1000))
  const parts = [
    { label: 'days', value: Math.floor(seconds / 86_400) },
    { label: 'hours', value: Math.floor(seconds / 3_600) % 24 },
    { label: 'min', value: Math.floor(seconds / 60) % 60 },
    { label: 'sec', value: seconds % 60 },
  ]

  return (
    <>
      <WidgetHeader title={widget.title} />
      <ul className="countdown">
        {parts.map(({ label, value }) => (
          <li key={label}>
            <strong>{value}</strong> <span>{label}</span>
          </li>
        ))}
      </ul>
      <p className="hint">
        {target.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
      </p>
    </>
  )
}
