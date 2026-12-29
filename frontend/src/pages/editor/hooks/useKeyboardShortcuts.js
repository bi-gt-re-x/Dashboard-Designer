import { useEffect } from 'react'

import { useDashboardStore } from '../../../store/dashboardStore.js'

/** Keyboard shortcuts for the editor. */
export function useKeyboardShortcuts() {
  useEffect(() => {
    function handleKeyDown(event) {
      // Leave typing alone.
      if (event.target.closest('input:not([type="radio"]), textarea, select')) return

      const { undo, redo, saveDashboard, selectWidget } = useDashboardStore.getState()
      const withCommand = event.metaKey || event.ctrlKey
      const key = event.key.toLowerCase()

      if (withCommand && key === 'z') {
        event.preventDefault()
        if (event.shiftKey) redo()
        else undo()
      } else if (withCommand && key === 's') {
        event.preventDefault()
        saveDashboard()
      } else if (key === 'escape') {
        selectWidget(null)
      }
      // TODO: copy, paste, duplicate, delete, and arrow keys to move.
      // The full list is in html/index.html (Keyboard shortcuts dialog).
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])
}
