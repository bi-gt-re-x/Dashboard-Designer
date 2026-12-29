import WidgetHeader from './WidgetHeader.jsx'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function HabitTrackerWidget({ widget }) {
  const habits = widget.data?.habits ?? []

  // TODO: save checked days (updateWidget) and count streaks.
  // Until then a checkbox only remembers its state while it is on screen.
  return (
    <>
      <WidgetHeader title={widget.title} />
      <table className="habits">
        <thead>
          <tr>
            <td />
            {DAYS.map((day) => (
              <th key={day} scope="col">
                <abbr title={day}>{day[0]}</abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {habits.map((habit) => (
            <tr key={habit.id}>
              <th scope="row">{habit.title}</th>
              {DAYS.map((day, index) => (
                <td key={day}>
                  <input
                    type="checkbox"
                    aria-label={`${habit.title}, ${day}`}
                    defaultChecked={habit.days[index]}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
