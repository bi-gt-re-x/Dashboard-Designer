import { useState } from 'react'

import AppShell from '../../components/layout/AppShell.jsx'
import PageContainer from '../../components/layout/PageContainer.jsx'
import TopBar from '../../components/layout/TopBar.jsx'
import SegmentedControl from '../../components/ui/SegmentedControl.jsx'
import { notImplemented } from '../../lib/utils.js'
import TemplateCard from './components/TemplateCard.jsx'
import TemplatePreviewModal from './components/TemplatePreviewModal.jsx'
import { TEMPLATE_CATEGORIES, templates } from './data/templates.js'

const FILTERS = [{ value: 'all', label: 'All' }, ...TEMPLATE_CATEGORIES]

// TODO: turn the template into a dashboard (new ids, defaults from the widget
// registry), pass it to loadDashboard, then go to the editor.
function applyTemplate(template) {
  notImplemented(`Using a template (${template.name})`)
}

export default function TemplatesPage() {
  const [category, setCategory] = useState('all')
  const [previewed, setPreviewed] = useState(null)

  // TODO: save the current dashboard as a template, and list those here too.
  return (
    <AppShell topBar={<TopBar title="Templates" />}>
      <PageContainer
        heading="Start from a template"
        description="Pick a layout, then change anything you like in the editor."
      >
        <SegmentedControl
          className="segmented--wrap filters"
          label="Filter by category"
          options={FILTERS}
          value={category}
          onChange={setCategory}
        />
        <div className="cards">
          {templates
            .filter((template) => category === 'all' || template.category === category)
            .map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onPreview={() => setPreviewed(template)}
                onUse={() => applyTemplate(template)}
              />
            ))}
        </div>
      </PageContainer>
      <TemplatePreviewModal
        template={previewed}
        onClose={() => setPreviewed(null)}
        onUse={applyTemplate}
      />
    </AppShell>
  )
}
