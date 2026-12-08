import { useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'

/** Counts up from zero when scrolled into view. */
export default function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const format = (number) => `${Math.round(number).toLocaleString('en-US')}${suffix}`

  useGSAP(
    () => {
      if (reducedMotion()) return
      const state = { value: 0 }
      const write = () => {
        ref.current.textContent = format(state.value)
      }
      write()
      gsap.to(state, {
        value,
        duration: 2.2,
        ease: 'power3.out',
        onUpdate: write,
        scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
      })
    },
    { scope: ref },
  )

  return <span ref={ref}>{format(value)}</span>
}
