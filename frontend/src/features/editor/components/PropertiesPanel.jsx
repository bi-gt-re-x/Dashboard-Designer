import { useState } from 'react'

import Input from '../../../components/ui/Input.jsx'
import Slider from '../../../components/ui/Slider.jsx'
import Tabs from '../../../components/ui/Tabs.jsx'
import { useDashboardStore } from '../../../store/dashboardStore.js'
import { getWidgetDefinition } from '../../widgets/registry/widgetRegistry.js'
import SettingField from './SettingField.jsx'

const TABS = ['Properties', 'Style', 'Layout']
const COLUMNS = 12

export default function PropertiesPanel() {
  const [tab, setTab] = useState(TABS[0])
  const updateWidget = useDashboardStore((state) => state.updateWidget)
  const widget = useDashboardStore((state) =>
    state.dashboard.data.widgets.find((item) => item.id === state.selectedWidgetId),
  )

  if (!widget) {
    return (
      <aside className="properties" aria-label="Selected widget">
        <p className="properties__name">Select a widget to change it.</p>
      </aside>
    )
  }

  const definition = getWidgetDefinition(widget.type)
  const Icon = definition?.icon

  function updateSetting(key, value) {
    updateWidget(widget.id, { settings: { ...widget.settings, [key]: value } })
  }

  function updateWidth(event) {
    const width = event.target.valueAsNumber
    if (width >= 1 && width <= COLUMNS) {
      updateWidget(widget.id, { layout: { ...widget.layout, width } })
    }
  }

  return (
    <aside className="properties" aria-label="Selected widget">
      <Tabs label="Panel view" tabs={TABS} value={tab} onChange={setTab} />
      <p className="properties__name">
        {Icon && <Icon className="icon" aria-hidden="true" />} {definition?.label ?? widget.type}
      </p>

      {tab === 'Properties' && (
        <>
          <section className="properties__group">
            <h3 className="section-title">General</h3>
            <Input
              label="Title"
              value={widget.title}
              onChange={(event) => updateWidget(widget.id, { title: event.target.value })}
            />
          </section>
          {definition?.fields.length > 0 && (
            <section className="properties__group">
              <h3 className="section-title">Settings</h3>
              {definition.fields.map((field) => (
                <SettingField
                  key={field.key}
                  field={field}
                  value={widget.settings[field.key]}
                  onChange={(value) => updateSetting(field.key, value)}
                />
              ))}
            </section>
          )}
        </>
      )}

      {/* TODO: add background, border and text options (markup in html/index.html). */}
      {tab === 'Style' && (
        <section className="properties__group">
          <h3 className="section-title">Spacing</h3>
          <Slider
            label="Inner spacing"
            min={8}
            max={48}
            value={widget.settings.padding ?? 26}
            onChange={(event) => updateSetting('padding', event.target.valueAsNumber)}
          />
        </section>
      )}

      {/* TODO: add height and position once the canvas uses them. */}
      {tab === 'Layout' && (
        <section className="properties__group">
          <h3 className="section-title">Size</h3>
          <Input
            label="Width (columns)"
            type="number"
            min={1}
            max={COLUMNS}
            value={widget.layout.width}
            onChange={updateWidth}
          />
        </section>
      )}
    </aside>
  )
}
