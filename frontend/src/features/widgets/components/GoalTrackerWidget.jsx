import { toPercent } from '../../../lib/utils.js'
import Meter from './Meter.jsx'
import WidgetHeader from './WidgetHeader.jsx'

export default function GoalTrackerWidget({ widget }) {
  const goals = widget.data?.goals ?? []

  // TODO: add, edit and remove goals.
  return (
    <>
      <WidgetHeader title={widget.title} />
      <ul className="goals">
        {goals.map((goal) => {
          const percent = toPercent(goal.current, goal.target)
          return (
            <li key={goal.id}>
              <div className="field__row">
                <span>{goal.title}</span>
                <span className="field__value">{percent}%</span>
              </div>
              <Meter label={goal.title} value={percent} />
              <p className="hint">
                {goal.current} of {goal.target} {goal.unit}
              </p>
            </li>
          )
        })}
      </ul>
    </>
  )
}
