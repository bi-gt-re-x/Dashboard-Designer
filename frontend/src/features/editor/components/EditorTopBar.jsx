import { Eye, Monitor, Pencil, RotateCcw, Smartphone, Tablet } from 'lucide-react'

import Button from '../../../components/ui/Button.jsx'
import SegmentedControl from '../../../components/ui/SegmentedControl.jsx'
import Tooltip from '../../../components/ui/Tooltip.jsx'
import { useDashboardStore } from '../../../store/dashboardStore.js'

const DEVICES = [
  { value: 'desktop', label: 'Desktop', icon: Monitor },
  { value: 'tablet', label: 'Tablet', icon: Tablet },
  { value: 'mobile', label: 'Mobile', icon: Smartphone },
]

export default function EditorTopBar({ device, onDeviceChange, onPreview }) {
  const name = useDashboardStore((state) => state.dashboard.name)
  const renameDashboard = useDashboardStore((state) => state.renameDashboard)
  const resetDashboard = useDashboardStore((state) => state.resetDashboard)
  const saveDashboard = useDashboardStore((state) => state.saveDashboard)

  // TODO: ask for the new name in a Modal, and confirm before resetting.
  return (
    <header className="topbar">
      <div className="topbar__side">
        <h1 className="topbar__title">{name}</h1>
        <Tooltip text="Rename">
          <Button variant="icon" aria-label="Rename dashboard" onClick={() => renameDashboard()}>
            <Pencil className="icon" />
          </Button>
        </Tooltip>
      </div>

      <SegmentedControl
        className="device-switch"
        label="Preview size"
        options={DEVICES}
        value={device}
        onChange={onDeviceChange}
      />

      <div className="topbar__side topbar__side--end">
        <Button className="button--collapsible" onClick={onPreview}>
          <Eye className="icon" aria-hidden="true" />
          <span className="button__text">Preview</span>
        </Button>
        <Button className="button--collapsible" onClick={() => resetDashboard()}>
          <RotateCcw className="icon" aria-hidden="true" />
          <span className="button__text">Reset</span>
        </Button>
        <Button variant="primary" onClick={() => saveDashboard()}>
          Save Changes
        </Button>
      </div>
    </header>
  )
}
