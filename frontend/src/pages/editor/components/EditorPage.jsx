import { EyeOff } from 'lucide-react'
import { useState } from 'react'

import AppShell from '../../../components/layout/AppShell.jsx'
import Button from '../../../components/ui/Button.jsx'
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts.js'
import CanvasToolbar from './CanvasToolbar.jsx'
import DashboardCanvas from './DashboardCanvas.jsx'
import EditorTopBar from './EditorTopBar.jsx'
import PropertiesPanel from './PropertiesPanel.jsx'
import WidgetLibrary from './WidgetLibrary.jsx'

export default function EditorPage() {
  /** @type {[import('../../../types/common.types.js').Device, Function]} */
  const [device, setDevice] = useState('desktop')
  const [preview, setPreview] = useState(false)
  useKeyboardShortcuts()

  return (
    <AppShell
      preview={preview}
      topBar={
        <EditorTopBar
          device={device}
          onDeviceChange={setDevice}
          onPreview={() => setPreview(true)}
        />
      }
      sidebar={<WidgetLibrary />}
      panel={<PropertiesPanel />}
    >
      <main className="main main--editor">
        <CanvasToolbar />
        <DashboardCanvas device={device} />
        <Button variant="primary" className="exit-preview" onClick={() => setPreview(false)}>
          <EyeOff className="icon" aria-hidden="true" /> Exit Preview
        </Button>
      </main>
    </AppShell>
  )
}
