import { useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'

/** Tweens between values whenever `value` changes. */
export default function AnimatedNumber({ value, decimals = 0 }) {
  const ref = useRef(null)
  const state = useRef({ value })

  useGSAP(
    () => {
      const write = () => {
        ref.current.textContent = state.current.value.toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      }
      write()
      gsap.to(state.current, {
        value,
        duration: reducedMotion() ? 0 : 0.6,
        ease: 'power2.out',
        overwrite: true,
        onUpdate: write,
      })
    },
    { dependencies: [value, decimals] },
  )

  return <span ref={ref} />
}
