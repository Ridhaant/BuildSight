// Preserve the same room, view and landmark controls when WebGL 2 is unavailable.
export function createStillTour(host) {
  const photo = document.createElement('div'),
    image = document.createElement('img'),
    hint = document.createElement('div')
  photo.className = 'stillView'
  photo.tabIndex = 0
  image.draggable = false
  hint.className = 'hintWalk'
  hint.textContent = 'Drag to pan · Still preview'
  const missing = document.createElement('div')
  missing.className = 'loadingWalk'
  missing.textContent = 'View unavailable'
  missing.hidden = true
  image.onerror = () => {
    image.hidden = true
    missing.hidden = false
  }
  photo.append(image, missing)
  host.replaceChildren(photo, hint)
  let x = 0.5,
    y = 0.5,
    drag,
    source
  function pan(dx = 0, dy = 0) {
    const w = photo.clientWidth,
      h = photo.clientHeight
    const rw = (image.naturalWidth || 1) / (image.naturalHeight || 1)
    const scale = Math.max(h, w / rw) * (source === 'promenade' ? 1.77 : 1.17)
    x = Math.max(0, Math.min(1, x + dx / Math.max(1, rw * scale - w)))
    y = Math.max(0, Math.min(1, y + dy / Math.max(1, scale - h)))
    image.style.height = scale + 'px'
    image.style.transform = `translate(${(w - rw * scale) * x}px,${(h - scale) * y}px)`
  }
  image.onload = () => pan()
  photo.onpointerdown = (e) => {
    photo.setPointerCapture(e.pointerId)
    drag = e
  }
  photo.onpointermove = (e) => {
    if (drag) {
      pan(drag.clientX - e.clientX, drag.clientY - e.clientY)
      drag = e
    }
  }
  photo.onpointerup = photo.onpointercancel = () => {
    drag = null
  }
  photo.onkeydown = (e) => {
    if (e.key.startsWith('Arrow')) {
      e.preventDefault()
      pan(
        e.key === 'ArrowRight' ? 55 : e.key === 'ArrowLeft' ? -55 : 0,
        e.key === 'ArrowUp' ? -55 : e.key === 'ArrowDown' ? 55 : 0,
      )
    }
  }
  return {
    visit({ s, a, r, media, reduced }) {
      const loc = s.mode === 'view' ? r.view : s.mode === 'unit' ? r : a
      if (source === loc.media) return
      source = loc.media
      x = y = 0.5
      image.hidden = false
      missing.hidden = true
      image.alt = loc.name || 'Window view'
      image.src = media[source]?.file || ''
      if (!reduced) image.animate([{ opacity: 0.36 }, { opacity: 1 }], { duration: 320 })
    },
    resize: () => pan(),
    destroy() {
      photo.remove()
      hint.remove()
    },
  }
}
