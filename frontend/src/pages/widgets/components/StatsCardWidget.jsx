import { ArrowDown, ArrowUp, CircleCheck, Clock, TrendingUp } from 'lucide-react'

const ICONS = { clock: Clock, check: CircleCheck, trend: TrendingUp }

const WIDTH = 300
const HEIGHT = 52

/** Turns numbers into SVG points that fill the sparkline box. */
function toPoints(values) {
  const min = Math.min(...values)
  const range = Math.max(...values) - min || 1

  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * WIDTH
      const y = HEIGHT - 8 - ((value - min) / range) * (HEIGHT - 16)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

export default function StatsCardWidget({ widget }) {
  const { icon, showTrend } = widget.settings
  const { value = '–', change, trend = [] } = widget.data ?? {}
  const Icon = ICONS[icon] ?? Clock
  const ChangeIcon = change?.direction === 'down' ? ArrowDown : ArrowUp

  // TODO: load the value from settings.metric instead of widget.data.
  return (
    <>
      <header className="stat__header">
        <span className="stat__icon">
          <Icon className="icon" aria-hidden="true" />
        </span>
        <h3>{widget.title}</h3>
      </header>
      <p className="stat__value">{value}</p>
      {change && (
        <p className="stat__change">
          <strong>
            <ChangeIcon className="icon" aria-label={change.direction} />
            {change.amount}
          </strong>
          {change.label}
        </p>
      )}
      {showTrend && trend.length > 1 && (
        <svg
          className="stat__sparkline"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon className="area" points={`0,${HEIGHT} ${toPoints(trend)} ${WIDTH},${HEIGHT}`} />
          <polyline className="line" points={toPoints(trend)} />
        </svg>
      )}
    </>
  )
}
