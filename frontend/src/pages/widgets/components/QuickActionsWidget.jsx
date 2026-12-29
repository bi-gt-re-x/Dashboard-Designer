import { ChartColumn, Play, Plus, Settings } from 'lucide-react'
import { Link } from 'react-router'

import Button from '../../../components/ui/Button.jsx'
import { notImplemented } from '../../../lib/utils.js'
import WidgetHeader from './WidgetHeader.jsx'

export default function QuickActionsWidget({ widget }) {
  return (
    <>
      <WidgetHeader title={widget.title} />
      <div className="actions">
        <Button onClick={() => notImplemented('Start Timer')}>
          <Play className="icon" aria-hidden="true" /> Start Timer
        </Button>
        <Button onClick={() => notImplemented('Add Task')}>
          <Plus className="icon" aria-hidden="true" /> Add Task
        </Button>
        <Button onClick={() => notImplemented('View Stats')}>
          <ChartColumn className="icon" aria-hidden="true" /> View Stats
        </Button>
        <Link className="button" to="/settings">
          <Settings className="icon" aria-hidden="true" /> Open Settings
        </Link>
      </div>
    </>
  )
}
