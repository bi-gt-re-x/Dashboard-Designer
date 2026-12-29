import { useId } from 'react'

import { cx } from '../../lib/utils.js'

/**
 * A menu built on the native popover, so it closes on Escape or an outside click.
 * items: { label, icon?, danger?, onSelect }[]
 */
export default function Dropdown({ label, trigger, triggerClassName, items }) {
  const id = useId()

  return (
    <>
      <button
        type="button"
        className={triggerClassName ?? 'icon-button'}
        aria-label={label}
        popoverTarget={id}
      >
        {trigger}
      </button>
      <div id={id} className="menu" popover="auto">
        {items.map(({ label: text, icon: Icon, danger, onSelect }) => (
          <button
            key={text}
            type="button"
            className={cx('menu__item', danger && 'menu__item--danger')}
            popoverTarget={id}
            popoverTargetAction="hide"
            onClick={onSelect}
          >
            {Icon && <Icon className="icon" aria-hidden="true" />}
            {text}
          </button>
        ))}
      </div>
    </>
  )
}
