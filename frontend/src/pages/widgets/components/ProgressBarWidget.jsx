import { toPercent } from '../../../lib/utils.js'
import Meter from './Meter.jsx'

export default function ProgressBarWidget({ widget }) {
  const { message, current, target, unit } = widget.settings
  const percent = toPercent(current, target)

  return (
    <>
      <svg
        className="progress__art"
        viewBox="0 0 320 110"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        fill="var(--accent)"
      >
        <path opacity=".25" d="M20 110 92 42l72 68z" />
        <path opacity=".35" d="m172 110 66-58 62 58z" />
        <path fill="var(--accent-solid)" d="m70 110 92-88 92 88z" />
        <path fill="#e6e1ff" d="m162 22 30 29-13 9-10-8-10 11-11-10-15 4z" />
        <path fill="none" stroke="var(--text-muted)" strokeWidth="2" d="M162 24V3" />
        <path d="M163 3h20l-6 6 6 6h-20z" />
      </svg>
      <p className="progress__text">
        <strong>{widget.title}</strong> {message}
      </p>
      <div className="progress__footer">
        <p className="field__row">
          <span>
            {current} of {target} {unit}
          </span>
          <span>{percent}%</span>
        </p>
        <Meter label={widget.title} value={percent} />
      </div>
    </>
  )
}
