import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

/**
 * Syncs Lenis smooth scrolling with GSAP ScrollTrigger inside a scoped container.
 */
export function useLenisGsap(
  scopeRef: RefObject<HTMLElement | null>,
  onSetup?: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger }) => void,
) {
  useEffect(() => {
    window.scrollTo(0, 0)

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    const onLenisScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onLenisScroll)

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      if (onSetup) {
        onSetup({ gsap, ScrollTrigger })
      }
    }, scopeRef)

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 150)

    return () => {
      window.clearTimeout(refreshTimer)
      ctx.revert()
      lenis.off('scroll', onLenisScroll)
      gsap.ticker.remove(rafCallback)
      lenis.destroy()
    }
  }, [scopeRef])
}
