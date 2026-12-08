// Smooth scrolling (Lenis) kept in sync with GSAP's ticker and ScrollTrigger.
import Lenis from 'lenis'
import { gsap, reducedMotion, ScrollTrigger } from './gsap'

let lenis = null
let locks = 0

function applyLock() {
  const locked = locks > 0
  document.documentElement.classList.toggle('scroll-locked', locked)
  if (locked) lenis?.stop()
  else lenis?.start()
}

/** Stops page scrolling until the returned function is called. */
export function lockScroll() {
  locks += 1
  applyLock()
  return () => {
    locks -= 1
    applyLock()
  }
}

export function startSmoothScroll() {
  if (reducedMotion()) return undefined

  lenis = new Lenis({ lerp: 0.09 })
  lenis.on('scroll', ScrollTrigger.update)
  const raf = (time) => lenis?.raf(time * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  applyLock()

  return () => {
    gsap.ticker.remove(raf)
    lenis.destroy()
    lenis = null
  }
}

export function scrollToTop({ smooth = false } = {}) {
  if (lenis) lenis.scrollTo(0, { immediate: !smooth, force: true })
  else window.scrollTo(0, 0)
}

export function scrollToElement(element, { immediate = false, offset = -96 } = {}) {
  if (!element) return
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(element, { immediate, offset, force: true })
  } else {
    window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY + offset)
  }
}
