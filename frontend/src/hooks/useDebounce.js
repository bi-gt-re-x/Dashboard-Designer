import { useEffect, useState } from 'react'

/** Returns `value` once it has stopped changing for `delay` ms. Useful for autosave and search. */
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
