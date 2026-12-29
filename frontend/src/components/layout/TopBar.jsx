/** The simple top bar: a page title with actions on the right. The editor has its own. */
export default function TopBar({ title, children }) {
  return (
    <header className="topbar">
      <h1 className="topbar__title">{title}</h1>
      {children && <div className="topbar__actions">{children}</div>}
    </header>
  )
}
