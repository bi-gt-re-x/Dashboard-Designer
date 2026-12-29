import { Blocks, LayoutDashboard, LayoutGrid, LayoutTemplate, Settings } from 'lucide-react'
import { NavLink } from 'react-router'

const LINKS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/dashboards', label: 'All Dashboards', icon: LayoutGrid },
  { to: '/widgets', label: 'Widgets', icon: Blocks },
  { to: '/templates', label: 'Templates', icon: LayoutTemplate },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function LeftSidebar({ children }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <svg className="brand__mark" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
          <path d="M9 2h9a8 8 0 0 1 0 16h-5v-5h5a3 3 0 0 0 0-6H9a2 2 0 0 0-2 2v13a4 4 0 0 1-4 4V8a6 6 0 0 1 6-6z" />
        </svg>
        Dashboard Studio
      </div>

      <nav className="nav" aria-label="Main">
        {LINKS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end className="nav__link">
            <Icon className="icon" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      {children}
    </aside>
  )
}
