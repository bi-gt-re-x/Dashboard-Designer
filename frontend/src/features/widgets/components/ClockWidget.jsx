import { useNow } from '../../../hooks/useNow.js'
import WidgetHeader from './WidgetHeader.jsx'

export default function ClockWidget({ widget }) {
  const now = useNow()
  const minutes = now.getMinutes()
  const hours = now.getHours() + minutes / 60

  // TODO: add a time zone setting (the timeZone option of toLocaleTimeString).
  return (
    <>
      <WidgetHeader title={widget.title} />
      <div className="clock">
        <svg className="clock__face" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="48" />
          <path strokeWidth="2" d="M50 7v5M93 50h-5M50 93v-5M7 50h5" />
          <path strokeWidth="4" d="M50 50V27" transform={`rotate(${hours * 30} 50 50)`} />
          <path strokeWidth="3" d="M50 50V16" transform={`rotate(${minutes * 6} 50 50)`} />
          <path
            className="second"
            strokeWidth="1.5"
            d="M50 58V13"
            transform={`rotate(${now.getSeconds() * 6} 50 50)`}
          />
        </svg>
        <div>
          <p className="clock__time">
            {now.toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
              hour12: !widget.settings.use24Hour,
            })}
          </p>
          <p className="hint">
            {now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>
    </>
  )
}
