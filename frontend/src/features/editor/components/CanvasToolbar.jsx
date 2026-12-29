import { Columns3, Redo2, Undo2 } from 'lucide-react'

import Button from '../../../components/ui/Button.jsx'
import { cx } from '../../../lib/utils.js'
import { useDashboardStore } from '../../../store/dashboardStore.js'
import { useSettingsStore } from '../../../store/settingsStore.js'

export default function CanvasToolbar() {
  const undo = useDashboardStore((state) => state.undo)
  const redo = useDashboardStore((state) => state.redo)
  const hasUnsavedChanges = useDashboardStore((state) => state.hasUnsavedChanges)
  const showGuides = useSettingsStore((state) => state.showGuides)
  const setShowGuides = useSettingsStore((state) => state.setShowGuides)

  // TODO: disable undo and redo when there is nothing to go back or forward to.
  // TODO: add snap to grid, layers, appearance and version history
  // (markup in html/index.html).
  return (
    <div className="canvas-toolbar" role="toolbar" aria-label="Canvas">
      <Button variant="icon" aria-label="Undo" title="Undo" onClick={() => undo()}>
        <Undo2 className="icon" />
      </Button>
      <Button variant="icon" aria-label="Redo" title="Redo" onClick={() => redo()}>
        <Redo2 className="icon" />
      </Button>
      <span className="canvas-toolbar__divider" />
      <label className="icon-button" title="Show grid guides">
        <Columns3 className="icon" aria-hidden="true" />
        <input
          className="visually-hidden"
          type="checkbox"
          aria-label="Show grid guides"
          checked={showGuides}
          onChange={(event) => setShowGuides(event.target.checked)}
        />
      </label>
      <p className={cx('save-status', hasUnsavedChanges && 'save-status--unsaved')} role="status">
        {hasUnsavedChanges ? 'Unsaved changes' : 'No changes'}
      </p>
    </div>
  )
}
