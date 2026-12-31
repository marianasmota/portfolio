import { useEffect, useRef, useState } from 'react'

// Clockwise order around the name, starting top-left — same as the sketch.
export const ORBIT_ORDER = ['p', 'g', 'c', 'w', 'a', 'e']

const QUERY = '(min-width: 901px) and (prefers-reduced-motion: no-preference)'
const SECONDS_PER_TURN = 70
const REST_SCALE = 0.72 // books orbit small and grow to full size (1) under the pointer

function matches() {
  return typeof window !== 'undefined' && window.matchMedia?.(QUERY).matches
}

/*
 * Moves every [data-orbit] child of the returned ref along an ellipse,
 * clockwise, with a gentle float. Hovering or focusing a card eases the
 * whole orbit to a stop and brings that book to full size, to be read and clicked.
 * Phones and reduced-motion users keep the static grid (enabled = false).
 */
export function useOrbit() {
  const ref = useRef(null)
  const [enabled, setEnabled] = useState(matches)

  useEffect(() => {
    const mq = window.matchMedia?.(QUERY)
    if (!mq) return
    const onChange = () => setEnabled(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const board = ref.current
    if (!enabled || !board) return

    const items = ORBIT_ORDER.map((key) => board.querySelector(`[data-orbit="${key}"]`))
    let width = board.clientWidth
    let height = board.clientHeight
    const ro = new ResizeObserver(() => {
      width = board.clientWidth
      height = board.clientHeight
    })
    ro.observe(board)

    let held = false
    let active = null // the card under the pointer / keyboard focus
    const onOver = (e) => {
      const card = e.target.closest('[data-orbit]')
      if (card) {
        held = true
        active = card
      }
    }
    const onOut = (e) => {
      const next = e.relatedTarget?.closest?.('[data-orbit]')
      active = next ?? null
      held = Boolean(next)
    }
    const onFocusIn = (e) => {
      held = true
      active = e.target.closest('[data-orbit]')
    }
    const onFocusOut = () => {
      held = false
      active = null
    }
    board.addEventListener('pointerover', onOver)
    board.addEventListener('pointerout', onOut)
    board.addEventListener('focusin', onFocusIn)
    board.addEventListener('focusout', onFocusOut)

    let angle = 0 // radians travelled so far
    let speed = 1 // 1 = full speed, 0 = stopped (eased)
    let time = 0
    const scales = items.map(() => REST_SCALE) // eased per card
    let last = performance.now()
    let frame

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      speed += ((held ? 0 : 1) - speed) * Math.min(dt * 4, 1)
      angle += ((2 * Math.PI) / SECONDS_PER_TURN) * dt * speed
      time += dt * speed

      // On narrower screens the whole orbit is drawn smaller (scale, not layout width,
      // so the catalog record inside a book is never cut)
      const fit = Math.min(1, Math.max(0.9, width / 1128))
      // room for a full-size book (190 × 270) at every point of the ellipse
      const rx = width / 2 - 95
      const ry = height / 2 - 135

      items.forEach((el, i) => {
        if (!el) return
        // start at -120deg (top-left) and space the six cards 60deg apart
        const theta = angle + ((-120 + i * 60) * Math.PI) / 180
        const sin = Math.sin(theta)
        const x = Math.cos(theta) * rx
        const y = sin * ry + Math.sin(time * 0.9 + i * 1.3) * 8
        const tilt = Math.sin(time * 0.6 + i) * 2.5
        // a touch smaller at the back (top)
        const target = el === active ? 1 : REST_SCALE * fit * (0.97 + 0.03 * sin)
        scales[i] += (target - scales[i]) * Math.min(dt * 8, 1)
        const scale = scales[i]
        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        el.style.zIndex = String(Math.round(10 + sin * 5))
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      board.removeEventListener('pointerover', onOver)
      board.removeEventListener('pointerout', onOut)
      board.removeEventListener('focusin', onFocusIn)
      board.removeEventListener('focusout', onFocusOut)
      items.forEach((el) => el && el.removeAttribute('style'))
    }
  }, [enabled])

  return { ref, enabled }
}
