import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import Preloader from '../components/layout/Preloader'
import { gsap, reducedMotion, ScrollTrigger } from '../lib/gsap'
import { scrollToElement, scrollToTop } from '../lib/scroll'
import { TransitionContext } from './transition'

export default function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  const curtain = useRef(null)
  const covering = useRef(false)
  const [loading, setLoading] = useState(() => !reducedMotion())
  const [revealed, setRevealed] = useState(() => reducedMotion())

  const go = useCallback(
    (to) => {
      const [path, anchor] = to.split('#')

      if ((path || pathname) === pathname) {
        if (anchor) scrollToElement(document.getElementById(anchor))
        else scrollToTop({ smooth: true })
        return
      }
      if (reducedMotion()) {
        navigate(to)
        return
      }
      if (covering.current) return

      covering.current = true
      setRevealed(false)
      gsap
        .timeline()
        .set(curtain.current, { display: 'block' })
        .fromTo(
          curtain.current.children,
          { yPercent: 101 },
          { yPercent: 0, duration: 0.55, ease: 'power4.inOut', stagger: 0.07 },
        )
        .add(() => {
          scrollToTop()
          navigate(to)
        })
    },
    [navigate, pathname],
  )

  // Runs after the next page has mounted: measure it, then lift the curtain.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!covering.current && !hash) scrollToTop()
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      if (hash) scrollToElement(document.getElementById(hash.slice(1)), { immediate: true })

      if (!covering.current) return
      gsap
        .timeline({
          onComplete: () => {
            gsap.set(curtain.current, { display: 'none' })
            covering.current = false
          },
        })
        .to(curtain.current.children, {
          yPercent: -101,
          duration: 0.65,
          ease: 'power4.inOut',
          stagger: 0.07,
          delay: 0.1,
        })
        .add(() => setRevealed(true), 0.35)
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  const value = useMemo(() => ({ go, revealed }), [go, revealed])

  return (
    <TransitionContext.Provider value={value}>
      {children}

      <div ref={curtain} aria-hidden="true" className="fixed inset-0 z-[70] hidden">
        <div className="absolute inset-0 bg-volt" />
        <div className="absolute inset-0 grid place-items-center bg-panel">
          <span className="display text-5xl text-volt sm:text-7xl">F&amp;S</span>
        </div>
      </div>

      {loading && <Preloader onReveal={() => setRevealed(true)} onDone={() => setLoading(false)} />}
    </TransitionContext.Provider>
  )
}
