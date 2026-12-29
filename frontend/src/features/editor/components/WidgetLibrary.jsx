import { ChevronDown, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import SearchInput from '../../../components/ui/SearchInput.jsx'
import { useDashboardStore } from '../../../store/dashboardStore.js'
import { findWidgets, WIDGET_CATEGORIES } from '../../widgets/registry/widgetRegistry.js'

/** The widget list in the editor's sidebar. */
export default function WidgetLibrary() {
  const [search, setSearch] = useState('')
  const addWidget = useDashboardStore((state) => state.addWidget)

  const groups = WIDGET_CATEGORIES.map((category) => ({
    ...category,
    widgets: findWidgets(category.value, search),
  })).filter((group) => group.widgets.length > 0)

  // TODO: let people drag a widget from here onto the canvas.
  return (
    <section className="library" aria-labelledby="library-title">
      <div className="field__row">
        <h2 className="section-title" id="library-title">
          Widgets
        </h2>
        <Link className="text-link" to="/widgets">
          Browse all
        </Link>
      </div>
      <SearchInput label="Search widgets" value={search} onChange={setSearch} />
      <div className="library__groups">
        {groups.map((group) => (
          <details key={group.value} className="library__group" open>
            <summary>
              {group.label} <ChevronDown className="icon" aria-hidden="true" />
            </summary>
            <ul className="library__list">
              {group.widgets.map(([type, { label, icon: Icon }]) => (
                <li key={type}>
                  <button
                    type="button"
                    className="library__item"
                    aria-label={`Add ${label}`}
                    onClick={() => addWidget(type)}
                  >
                    <Icon className="icon" aria-hidden="true" />
                    {label}
                    <Plus className="icon" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </details>
        ))}
        {groups.length === 0 && <p className="hint">No widgets match your search.</p>}
      </div>
    </section>
  )
}
