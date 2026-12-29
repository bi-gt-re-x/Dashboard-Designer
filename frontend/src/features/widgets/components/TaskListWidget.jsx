import { cx } from '../../../lib/utils.js'
import WidgetHeader from './WidgetHeader.jsx'

export default function TaskListWidget({ widget }) {
  const tasks = widget.data?.tasks ?? []

  // TODO: save checked tasks (updateWidget), and add, edit and remove tasks.
  // Until then a checkbox only remembers its state while it is on screen.
  return (
    <>
      <WidgetHeader title={widget.title} />
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="tasks__item">
            <label className="checkbox">
              <input type="checkbox" defaultChecked={task.done} />
              <span>{task.title}</span>
            </label>
            {task.due && (
              <span className={cx('badge', task.due === 'Today' && 'badge--accent')}>
                {task.due}
              </span>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}
