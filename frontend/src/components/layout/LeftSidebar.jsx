import { Blocks, LayoutDashboard, LayoutGrid, LayoutTemplate, Settings } from 'lucide-react'
import { NavLink } from 'react-router'

const LINKS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/dashboards', label: 'All Dashboards', icon: LayoutGrid },
  { to: '/widgets', label: 'Widgets', icon: Blocks },
  { to: '/templates', label: 'Templates', icon: LayoutTemplate },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function LeftSidebar({}) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <svg className="brand__mark" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
          <path d="M9 2h9a8 8 0 0 1 0 16h-5v-5h5a3 3 0 0 0 0-6H9a2 2 0 0 0-2 2v13a4 4 0 0 1-4 4V8a6 6 0 0 1 6-6z"/>
        </svg>
        Dashboard Studio
      </div>

      <nav className="nav" aria-label="Main">
        <a className="nav__link" href="index.html">
          <svg className="icon" aria-hidden="true"><use href="#icon-dashboard"></use></svg>
          Dashboard
        </a>
        <a className="nav__link" href="dashboards.html" aria-current="page">
          <svg className="icon" aria-hidden="true"><use href="#icon-grid"></use></svg>
          All Dashboards
        </a>
        <a className="nav__link" href="widgets.html">
          <svg className="icon" aria-hidden="true"><use href="#icon-widgets"></use></svg>
          Widgets
        </a>
        <a className="nav__link" href="templates.html">
          <svg className="icon" aria-hidden="true"><use href="#icon-template"></use></svg>
          Templates
        </a>
        <a className="nav__link" href="settings.html">
          <svg className="icon" aria-hidden="true"><use href="#icon-settings"></use></svg>
          Settings
        </a>
      </nav>
    </aside>
  )
}
