import { useEffect, useRef } from 'react'

/**
 * Subtle warm-amber and lime ambient halo following fine pointers smoothly without blocking clicks.
 */
export function CursorHalo() {
  const haloRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    let tx = window.innerWidth * 0.5
    let ty = window.innerHeight * 0.4
    let sx = tx
    let sy = ty
    let raf = 0

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
    }

    window.addEventListener('pointermove', onMove, { passive: true })

    const tick = () => {
      raf = requestAnimationFrame(tick)
      sx += (tx - sx) * 0.12
      sy += (ty - sy) * 0.12
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${(sx - 180).toFixed(1)}px, ${(sy - 180).toFixed(1)}px, 0)`
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div
      ref={haloRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-10 h-[360px] w-[360px] rounded-full opacity-40 blur-3xl will-change-transform"
      style={{
        background:
          'radial-gradient(circle, rgba(255, 87, 51, 0.14) 0%, rgba(190, 242, 100, 0.08) 45%, transparent 72%)',
      }}
    />
  )
}
