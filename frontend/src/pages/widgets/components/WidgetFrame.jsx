import { cx } from '../../../lib/utils.js'
import { getWidgetDefinition } from '../registry/widgetRegistry.js'

/**
 * The box every widget sits in. It picks the component for widget.type and
 * handles selection; `children` is drawn on top (the editor adds its handles there).
 */
export default function WidgetFrame({ widget, selected = false, onSelect, children }) {
  const definition = getWidgetDefinition(widget.type)
  const { tone, padding } = widget.settings

  const style = { '--span': widget.layout.width }
  if (tone) style['--tone'] = `var(--${tone})`
  if (padding != null) style['--widget-padding'] = `${padding}px`

  return (
    <article className={cx('widget', definition?.frameClass)} style={style} onClick={onSelect}>
      {onSelect && (
        <input
          className="widget__select"
          type="radio"
          name="selected-widget"
          aria-label={`Select ${widget.title}`}
          checked={selected}
          onChange={onSelect}
        />
      )}
      {definition ? (
        <definition.component widget={widget} />
      ) : (
        <p className="hint">This widget type isn&apos;t supported: {widget.type}</p>
      )}
      {children}
    </article>
  )
}
