import Button from '../../../components/ui/Button.jsx'
import Modal from '../../../components/ui/Modal.jsx'
import LayoutThumbnail from '../../dashboard/components/LayoutThumbnail.jsx'
import { widgetRegistry } from '../../widgets/registry/widgetRegistry.js'

/** Open while `template` is set. */
export default function TemplatePreviewModal({ template, onClose, onUse }) {
  return (
    <Modal
      wide
      open={template !== null}
      onClose={onClose}
      title={template?.name}
      footer={
        <Button variant="primary" onClick={() => onUse(template)}>
          Use Template
        </Button>
      }
    >
      {template && (
        <div className="template-preview">
          <LayoutThumbnail
            layouts={template.widgets.map((widget) => widget.layout)}
            tone={template.tone}
          />
          <div>
            <p>{template.description}</p>
            <ul>
              {template.widgets.map(({ type }, index) => {
                const { icon: Icon, label } = widgetRegistry[type]
                return (
                  <li key={index}>
                    <Icon className="icon" aria-hidden="true" /> {label}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}
    </Modal>
  )
}
