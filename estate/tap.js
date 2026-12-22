// A fast camera or floor swipe can suppress the browser's next synthetic
// click. Consume only a single-finger tap that stays on the same button.
export function tapButtons(surface, selector) {
  let tap = null
  const clear = () => {
    tap = null
  }
  surface.addEventListener(
    'touchstart',
    (e) => {
      const button = e.target.closest(selector)
      const point = e.touches[0]
      tap =
        button && e.touches.length === 1
          ? { button, x: point.clientX, y: point.clientY, id: point.identifier }
          : null
    },
    { passive: true },
  )
  const missed = (point) =>
    !point || point.identifier !== tap.id || Math.hypot(point.clientX - tap.x, point.clientY - tap.y) > 9
  surface.addEventListener(
    'touchmove',
    (e) => {
      if (tap && (e.touches.length !== 1 || missed(e.touches[0]))) clear()
    },
    { passive: true },
  )
  surface.addEventListener('touchcancel', clear)
  surface.addEventListener(
    'touchend',
    (e) => {
      const point = e.changedTouches[0]
      if (!tap || !e.cancelable || e.touches.length || missed(point)) return clear()
      const { button } = tap
      clear()
      if (!button.contains(document.elementFromPoint(point.clientX, point.clientY))) return
      e.preventDefault()
      button.click()
    },
    { passive: false },
  )
}
