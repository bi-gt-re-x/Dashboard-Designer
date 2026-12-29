import { LayoutGrid, Plus, ServerOff } from 'lucide-react'
import { useState } from 'react'

import AppShell from '../../components/layout/AppShell.jsx'
import PageContainer from '../../components/layout/PageContainer.jsx'
import TopBar from '../../components/layout/TopBar.jsx'
import Button from '../../components/ui/Button.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import SearchInput from '../../components/ui/SearchInput.jsx'
import DashboardCard from './components/DashboardCard.jsx'
import NewDashboardModal from './components/NewDashboardModal.jsx'
import { useDashboards } from './hooks/useDashboards.js'

export default function DashboardsPage() {
  const [creating, setCreating] = useState(false)

  return (
    <AppShell
      topBar={
        <TopBar title="All Dashboards">
          <Button variant="primary" onClick={() => setCreating(true)}>
            <Plus className="icon" aria-hidden="true" /> New Dashboard
          </Button>
        </TopBar>
      }
    >
      <PageContainer>
        <DashboardList />
      </PageContainer>
      <NewDashboardModal open={creating} onClose={() => setCreating(false)} />
    </AppShell>
  )
}

function DashboardList() {
  const { data: dashboards, isPending, isError, refetch } = useDashboards()
  const [search, setSearch] = useState('')

  if (isPending) return <p className="hint">Loading dashboards…</p>

  if (isError) {
    return (
      <EmptyState
        icon={ServerOff}
        title="Can't reach the server"
        description="Start the backend, then try again."
      >
        <Button onClick={() => refetch()}>Try Again</Button>
      </EmptyState>
    )
  }

  if (dashboards.length === 0) {
    return (
      <EmptyState
        icon={LayoutGrid}
        title="No saved dashboards yet"
        description="Dashboards you create will show up here."
      />
    )
  }

  const text = search.trim().toLowerCase()
  const matches = dashboards.filter(({ name }) => name.toLowerCase().includes(text))

  // TODO: sort by name, last edited or date created.
  return (
    <>
      <div className="page__toolbar">
        <SearchInput label="Search dashboards" value={search} onChange={setSearch} />
      </div>
      {matches.length === 0 && <p className="hint">No dashboards match your search.</p>}
      <div className="cards">
        {matches.map((dashboard) => (
          <DashboardCard key={dashboard.id} dashboard={dashboard} />
        ))}
      </div>
    </>
  )
}
