import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export interface PointerState {
  x: number
  y: number
  smoothX: number
  smoothY: number
}

export interface WebGLSetupContext {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  width: number
  height: number
}

export interface WebGLSceneLifecycle {
  update: (elapsed: number, delta: number, pointer: PointerState, scrollProgress: number) => void
  renderFrame?: () => void
  onResize?: (width: number, height: number) => void
  dispose?: () => void
}

interface WebGLStageProps {
  className?: string
  fov?: number
  cameraZ?: number
  setup: (ctx: WebGLSetupContext) => WebGLSceneLifecycle
  ariaLabel?: string
}

/**
 * Reusable Three.js stage with IntersectionObserver pausing, ResizeObserver,
 * optional custom post-processing renderFrame, pointer damping, and GPU cleanup.
 */
export function WebGLStage({
  className = '',
  fov = 45,
  cameraZ = 6,
  setup,
  ariaLabel = 'Interactive 3D canvas',
}: WebGLStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const setupRef = useRef(setup)
  setupRef.current = setup

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const initialW = Math.max(host.clientWidth, 1)
    const initialH = Math.max(host.clientHeight, 1)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(fov, initialW / initialH, 0.1, 100)
    camera.position.set(0, 0, cameraZ)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(initialW, initialH)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'

    host.appendChild(renderer.domElement)

    const lifecycle = setupRef.current({
      scene,
      camera,
      renderer,
      width: initialW,
      height: initialH,
    })

    const pointer: PointerState = { x: 0, y: 0, smoothX: 0, smoothY: 0 }

    const handleWindowPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1
      pointer.y = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1)
    }

    window.addEventListener('pointermove', handleWindowPointer, { passive: true })

    let isVisible = true
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.01 },
    )
    io.observe(host)

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = Math.max(Math.round(entry.contentRect.width), 1)
      const h = Math.max(Math.round(entry.contentRect.height), 1)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      lifecycle.onResize?.(w, h)
    })
    ro.observe(host)

    let rafId = 0
    let lastTime = performance.now()
    const startTime = lastTime

    const getScrollProgress = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
      return Math.min(1, Math.max(0, window.scrollY / maxScroll))
    }

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick)
      if (!isVisible) {
        lastTime = now
        return
      }
      const delta = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const elapsed = (now - startTime) / 1000

      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.08
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.08

      lifecycle.update(elapsed, delta, pointer, getScrollProgress())
      if (lifecycle.renderFrame) {
        lifecycle.renderFrame()
      } else {
        renderer.render(scene, camera)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', handleWindowPointer)
      lifecycle.dispose?.()

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
          obj.geometry?.dispose()
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material?.dispose()
          }
        }
      })

      renderer.dispose()
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [fov, cameraZ])

  return <div ref={hostRef} className={className} role="img" aria-label={ariaLabel} />
}
