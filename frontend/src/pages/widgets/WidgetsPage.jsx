import { Plus } from 'lucide-react'
import { useState } from 'react'

import AppShell from '../../components/layout/AppShell.jsx'
import PageContainer from '../../components/layout/PageContainer.jsx'
import TopBar from '../../components/layout/TopBar.jsx'
import Button from '../../components/ui/Button.jsx'
import SearchInput from '../../components/ui/SearchInput.jsx'
import SegmentedControl from '../../components/ui/SegmentedControl.jsx'
import { useDashboardStore } from '../../store/dashboardStore.js'
import WidgetFrame from './components/WidgetFrame.jsx'
import {
  createSampleWidget,
  findWidgets,
  WIDGET_CATEGORIES,
} from './registry/widgetRegistry.js'

const FILTERS = [{ value: 'all', label: 'All' }, ...WIDGET_CATEGORIES]

export default function WidgetsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const addWidget = useDashboardStore((state) => state.addWidget)
  const matches = findWidgets(category, search)

  return (
    <AppShell topBar={<TopBar title="Widgets" />}>
      <PageContainer
        heading="Widget library"
        description="Everything you can add to a dashboard, shown with example content."
      >
        <div className="page__toolbar">
          <SearchInput label="Search widgets" value={search} onChange={setSearch} />
          <SegmentedControl
            className="segmented--wrap"
            label="Filter by category"
            options={FILTERS}
            value={category}
            onChange={setCategory}
          />
        </div>
        {matches.length === 0 && <p className="hint">No widgets match your search.</p>}
        <div className="widget-library">
          {matches.map(([type, { label, description }]) => (
            <div key={type} className="library-entry">
              <WidgetFrame widget={createSampleWidget(type)} />
              <div className="library-entry__info">
                <div>
                  <h3>{label}</h3>
                  <p>{description}</p>
                </div>
                <Button size="small" aria-label={`Add ${label}`} onClick={() => addWidget(type)}>
                  <Plus className="icon" aria-hidden="true" /> Add
                </Button>
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </AppShell>
  )
}
