import Button from '../../../components/ui/Button.jsx'
import LayoutThumbnail from '../../dashboard/components/LayoutThumbnail.jsx'
import { TEMPLATE_CATEGORIES } from '../data/templates.js'

export default function TemplateCard({ template, onPreview, onUse }) {
  const category = TEMPLATE_CATEGORIES.find(({ value }) => value === template.category)

  return (
    <article className="card">
      <LayoutThumbnail
        layouts={template.widgets.map((widget) => widget.layout)}
        tone={template.tone}
      />
      <div className="card__body">
        <p className="card__meta">{category.label}</p>
        <div className="card__title">
          <h3>{template.name}</h3>
        </div>
        <p className="card__description">{template.description}</p>
        <div className="card__actions">
          <Button size="small" aria-label={`Preview ${template.name}`} onClick={onPreview}>
            Preview
          </Button>
          <Button size="small" aria-label={`Use ${template.name}`} onClick={onUse}>
            Use Template
          </Button>
        </div>
      </div>
    </article>
  )
}
