/** A centered message for empty lists, failed requests and searches without results. */
export default function EmptyState({ icon: Icon, title, description, children }) {
  return (
    <div className="empty">
      <Icon className="icon" aria-hidden="true" />
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {children && <div className="empty__actions">{children}</div>}
    </div>
  )
}
