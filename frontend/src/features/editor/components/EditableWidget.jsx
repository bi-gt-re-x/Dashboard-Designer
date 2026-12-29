import { Copy, GripVertical, Trash2 } from 'lucide-react'

import Button from '../../../components/ui/Button.jsx'
import { useDashboardStore } from '../../../store/dashboardStore.js'
import WidgetFrame from '../../widgets/components/WidgetFrame.jsx'

const HANDLES = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']

/** A widget on the canvas, with resize handles and a toolbar while it is selected. */
export default function EditableWidget({ widget }) {
  const selected = useDashboardStore((state) => state.selectedWidgetId === widget.id)
  const selectWidget = useDashboardStore((state) => state.selectWidget)
  const moveWidget = useDashboardStore((state) => state.moveWidget)
  const resizeWidget = useDashboardStore((state) => state.resizeWidget)
  const duplicateWidget = useDashboardStore((state) => state.duplicateWidget)
  const removeWidget = useDashboardStore((state) => state.removeWidget)

  // TODO: replace the pointer-down calls with real dragging: follow the pointer,
  // turn pixels into grid cells, and update the layout on release.
  return (
    <WidgetFrame widget={widget} selected={selected} onSelect={() => selectWidget(widget.id)}>
      {selected && (
        // Clicks here act on the widget, so they shouldn't also select it.
        <div className="widget__selection" onClick={(event) => event.stopPropagation()}>
          {HANDLES.map((side) => (
            <span
              key={side}
              className={`handle handle--${side}`}
              onPointerDown={() => resizeWidget(widget.id, side)}
            />
          ))}
          <div className="widget__toolbar">
            <Button
              variant="icon"
              className="drag-handle"
              aria-label={`Move ${widget.title}`}
              onPointerDown={() => moveWidget(widget.id)}
            >
              <GripVertical className="icon" />
            </Button>
            <Button
              variant="icon"
              aria-label={`Duplicate ${widget.title}`}
              onClick={() => duplicateWidget(widget.id)}
            >
              <Copy className="icon" />
            </Button>
            <Button
              variant="icon"
              aria-label={`Delete ${widget.title}`}
              onClick={() => removeWidget(widget.id)}
            >
              <Trash2 className="icon" />
            </Button>
          </div>
        </div>
      )}
    </WidgetFrame>
  )
}
