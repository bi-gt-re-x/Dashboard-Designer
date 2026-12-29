import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

import Button from '../../../components/ui/Button.jsx'
import { useNow } from '../../../hooks/useNow.js'
import { cx } from '../../../lib/utils.js'
import WidgetHeader from './WidgetHeader.jsx'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** The weeks that cover a month, padded with days from the months around it. */
function getWeeks(year, month) {
  const offset = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const weekCount = Math.ceil((offset + daysInMonth) / 7)

  return Array.from({ length: weekCount }, (_, week) =>
    WEEKDAYS.map((_, day) => new Date(year, month, week * 7 + day - offset + 1)),
  )
}

export default function CalendarWidget() {
  const today = useNow()
  const [monthOffset, setMonthOffset] = useState(0)

  const month = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1)
  const weeks = getWeeks(month.getFullYear(), month.getMonth())

  // TODO: mark days that have events with className="has-event".
  return (
    <>
      <WidgetHeader
        title={month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      >
        <div className="calendar-nav">
          <Button
            variant="icon"
            aria-label="Previous month"
            onClick={() => setMonthOffset(monthOffset - 1)}
          >
            <ChevronLeft className="icon" />
          </Button>
          <Button
            variant="icon"
            aria-label="Next month"
            onClick={() => setMonthOffset(monthOffset + 1)}
          >
            <ChevronRight className="icon" />
          </Button>
        </div>
      </WidgetHeader>
      <table className="calendar">
        <thead>
          <tr>
            {WEEKDAYS.map((day) => (
              <th key={day} scope="col">
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0].getTime()}>
              {week.map((date) => {
                const isToday = date.toDateString() === today.toDateString()
                return (
                  <td
                    key={date.getTime()}
                    className={cx(date.getMonth() !== month.getMonth() && 'is-outside')}
                  >
                    {isToday ? <span aria-current="date">{date.getDate()}</span> : date.getDate()}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
