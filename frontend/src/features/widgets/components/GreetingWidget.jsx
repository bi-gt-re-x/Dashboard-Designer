import { Calendar } from 'lucide-react'

import { useNow } from '../../../hooks/useNow.js'

export default function GreetingWidget({ widget }) {
  const now = useNow()
  const { icon, text, showDate } = widget.settings

  // TODO: change the title with the time of day when settings.useTimeOfDay is on.
  return (
    <>
      <div>
        <h2 className="greeting__title">
          {icon} {widget.title}
        </h2>
        <p className="greeting__subtitle">{text}</p>
      </div>
      {showDate && (
        <p className="greeting__date">
          <Calendar className="icon" aria-hidden="true" />
          {now.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </p>
      )}
    </>
  )
}
