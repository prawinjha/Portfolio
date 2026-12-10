import { useEffect, useRef } from 'react'

// Wide diagrams (sitemaps) scroll sideways on small screens. Start them scrolled
// to the middle so the root node is visible, instead of the left edge.
export function useCenteredScroll() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (el && el.scrollWidth > el.clientWidth) {
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
    }
  }, [])

  return ref
}
