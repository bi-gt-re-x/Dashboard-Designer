/** Join class names, skipping empty ones: cx('a', isOn && 'b') */
export function cx(...names) {
  return names.filter(Boolean).join(' ')
}

/** Marks logic that still has to be written, so a dead button explains itself. */
export function notImplemented(name) {
  console.warn(`TODO: ${name} isn't implemented yet.`)
}

/** `current` as a whole percent of `target`, kept between 0 and 100. */
export function toPercent(current, target) {
  if (!(target > 0)) return 0
  return Math.min(100, Math.max(0, Math.round((current / target) * 100)))
}
