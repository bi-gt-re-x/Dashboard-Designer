/** The scrolling content area of a page, with an optional heading. */
export default function PageContainer({ heading, description, children }) {
  return (
    <main className="main">
      <div className="page">
        {heading && (
          <div className="page__intro">
            <h2>{heading}</h2>
            {description && <p>{description}</p>}
          </div>
        )}
        {children}
      </div>
    </main>
  )
}
