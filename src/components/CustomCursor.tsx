import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'

/**
 * Decorative followers — system cursor stays visible.
 * Ring: `back.out` (overshoot). Dot: longer duration + smooth ease — trails the ring in time, no overshoot.
 */
const RING_DURATION = 0.65
const DOT_DURATION = 1.15
const RING_EASE = 'back.out'
const DOT_EASE = 'power3.out'

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const started = useRef(false)
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false
    return (
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  })

  useEffect(() => {
    if (!enabled) return

    const ringEl = ring.current
    const dotEl = dot.current
    if (!ringEl || !dotEl) return

    gsap.set([ringEl, dotEl], { xPercent: -50, yPercent: -50 })

    const ringXTo = gsap.quickTo(ringEl, 'x', {
      duration: RING_DURATION,
      ease: RING_EASE,
    })
    const ringYTo = gsap.quickTo(ringEl, 'y', {
      duration: RING_DURATION,
      ease: RING_EASE,
    })
    const dotXTo = gsap.quickTo(dotEl, 'x', {
      duration: DOT_DURATION,
      ease: DOT_EASE,
    })
    const dotYTo = gsap.quickTo(dotEl, 'y', {
      duration: DOT_DURATION,
      ease: DOT_EASE,
    })

    const move = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY

      if (!started.current) {
        gsap.set([ringEl, dotEl], { x, y })
        ringEl.style.opacity = '1'
        dotEl.style.opacity = '1'
        started.current = true
        return
      }

      ringXTo(x)
      ringYTo(y)
      dotXTo(x)
      dotYTo(y)
    }

    window.addEventListener('mousemove', move)
    return () => {
      window.removeEventListener('mousemove', move)
      gsap.killTweensOf([ringEl, dotEl])
    }
  }, [enabled])

  if (!enabled) return null

  const layer = (
    <div
      className="pointer-events-none fixed inset-0 z-[2147483646]"
      aria-hidden
    >
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-accent opacity-0"
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[99] h-10 w-10 rounded-full border-2 border-ink-primary bg-transparent opacity-0"
      />
    </div>
  )

  return typeof document !== 'undefined'
    ? createPortal(layer, document.body)
    : null
}
