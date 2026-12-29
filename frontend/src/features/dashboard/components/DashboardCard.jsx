import { Copy, Ellipsis, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router'

import Dropdown from '../../../components/ui/Dropdown.jsx'
import { notImplemented } from '../../../lib/utils.js'
import { useDashboardStore } from '../../../store/dashboardStore.js'
import LayoutThumbnail from './LayoutThumbnail.jsx'

/** One saved dashboard, as returned by the backend. */
export default function DashboardCard({ dashboard }) {
  const navigate = useNavigate()
  const loadDashboard = useDashboardStore((state) => state.loadDashboard)
  const { widgets } = dashboard.data

  // TODO: warn first if the open dashboard has unsaved changes.
  function open() {
    loadDashboard(dashboard)
    navigate('/')
  }

  const edited = new Date(dashboard.updated_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

  return (
    <article className="card">
      <LayoutThumbnail layouts={widgets.map((widget) => widget.layout)} />
      <div className="card__body">
        <div className="card__title">
          <h3>
            <button type="button" className="card__open" onClick={open}>
              {dashboard.name}
            </button>
          </h3>
          <Dropdown
            label={`${dashboard.name} actions`}
            trigger={<Ellipsis className="icon" />}
            items={[
              {
                label: 'Duplicate',
                icon: Copy,
                onSelect: () => notImplemented('Duplicate dashboard'),
              },
              {
                label: 'Delete',
                icon: Trash2,
                danger: true,
                onSelect: () => notImplemented('Delete dashboard'),
              },
            ]}
          />
        </div>
        <p className="card__meta">
          {widgets.length} {widgets.length === 1 ? 'widget' : 'widgets'} · Edited {edited}
        </p>
      </div>
    </article>
  )
}
