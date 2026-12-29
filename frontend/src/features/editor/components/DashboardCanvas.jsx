import { Plus } from 'lucide-react'

import Button from '../../../components/ui/Button.jsx'
import { cx } from '../../../lib/utils.js'
import { useDashboardStore } from '../../../store/dashboardStore.js'
import { useSettingsStore } from '../../../store/settingsStore.js'
import EditableWidget from './EditableWidget.jsx'

export default function DashboardCanvas({ device }) {
  const { sections = [], widgets } = useDashboardStore((state) => state.dashboard.data)
  const addSection = useDashboardStore((state) => state.addSection)
  const showGuides = useSettingsStore((state) => state.showGuides)
  const widgetsById = new Map(widgets.map((widget) => [widget.id, widget]))

  // TODO: drag to reorder. Widgets flow in widgetIds order for now, so
  // layout.x, layout.y and layout.height aren't used here yet.
  // TODO: show an EmptyState when there are no widgets.
  return (
    <div className={cx('canvas', `canvas--${device}`, showGuides && 'canvas--guides')}>
      {sections.map((section) => (
        <section key={section.id} className="section" aria-label={section.title}>
          <header className="section__header">
            <h2>{section.title}</h2>
          </header>
          <div className="section__grid">
            {section.widgetIds.map((id) => {
              const widget = widgetsById.get(id)
              return widget && <EditableWidget key={id} widget={widget} />
            })}
          </div>
        </section>
      ))}
      <Button className="add-section" onClick={() => addSection()}>
        <Plus className="icon" aria-hidden="true" /> Add Section
      </Button>
    </div>
  )
}
