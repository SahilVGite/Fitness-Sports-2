import { useEffect, useRef } from 'react'
import { usePageTransition } from '../context/transition'
import { gsap, reducedMotion, useGSAP } from '../lib/gsap'

/** A page entrance timeline that waits until the preloader / curtain is gone. */
export function useIntro(build, scope) {
  const { revealed } = usePageTransition()
  const timeline = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      timeline.current = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } })
      build(timeline.current)
    },
    { scope },
  )

  useEffect(() => {
    if (revealed) timeline.current?.play()
  }, [revealed])
}
