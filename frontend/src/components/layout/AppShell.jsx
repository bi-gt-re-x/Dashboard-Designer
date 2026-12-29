import { useEffect } from 'react'

import { cx } from '../../lib/utils.js'
import { useSettingsStore } from '../../store/settingsStore.js'
import LeftSidebar from './LeftSidebar.jsx'

/**
 * The frame around every page: sidebar | content | optional right panel.
 * `sidebar` adds content below the navigation. `preview` hides everything but the content.
 */
export default function AppShell({ topBar, sidebar, panel, preview = false, children }) {
  const theme = useSettingsStore((state) => state.theme)
  const accent = useSettingsStore((state) => state.accent)

  // globals.css picks its colors from these attributes.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.accent = accent
  }, [theme, accent])

  return (
    <div className={cx('app', panel && 'app--panel', preview && 'app--preview')}>
      <LeftSidebar>{sidebar}</LeftSidebar>
      {topBar}
      {children}
      {panel}
    </div>
  )
}
