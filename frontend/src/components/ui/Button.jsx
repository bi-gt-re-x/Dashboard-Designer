import { cx } from '../../lib/utils.js'

/**
 * variant: 'default' | 'primary' | 'danger' | 'icon'
 * An icon-only button needs an aria-label.
 */
export default function Button({ variant = 'default', size, className, ...props }) {
  const classes =
    variant === 'icon'
      ? 'icon-button'
      : cx('button', variant !== 'default' && `button--${variant}`, size && `button--${size}`)

  return <button type="button" className={cx(classes, className)} {...props} />
}
