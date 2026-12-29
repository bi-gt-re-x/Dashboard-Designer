import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'

import { cx } from '../../lib/utils.js'
import Button from './Button.jsx'

/** A native <dialog>. The browser handles focus and the Escape key. */
export default function Modal({ open, onClose, title, footer, wide = false, children }) {
  const ref = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={cx('dialog', wide && 'dialog--wide')}
      aria-labelledby={titleId}
      onClose={onClose}
    >
      <header className="dialog__header">
        <h2 id={titleId}>{title}</h2>
        <Button variant="icon" aria-label="Close" onClick={onClose}>
          <X className="icon" />
        </Button>
      </header>
      <div className="dialog__body">{children}</div>
      {footer && <footer className="dialog__footer">{footer}</footer>}
    </dialog>
  )
}
