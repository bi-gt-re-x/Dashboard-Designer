/** A widget's title, with optional controls on the right. */
export default function WidgetHeader({ title, children }) {
  return (
    <header className="widget__header">
      <h3 className="widget__title">{title}</h3>
      {children}
    </header>
  )
}
