import { useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { finePointer } from '../../lib/utils'

/** Pulls its child toward the pointer. */
export default function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (!finePointer() || reducedMotion()) return undefined

      const element = ref.current
      const moveX = gsap.quickTo(element, 'x', { duration: 0.5, ease: 'power3' })
      const moveY = gsap.quickTo(element, 'y', { duration: 0.5, ease: 'power3' })

      const onMove = (event) => {
        const rect = element.getBoundingClientRect()
        moveX((event.clientX - rect.left - rect.width / 2) * strength)
        moveY((event.clientY - rect.top - rect.height / 2) * strength)
      }
      const onLeave = () => {
        moveX(0)
        moveY(0)
      }

      element.addEventListener('pointermove', onMove)
      element.addEventListener('pointerleave', onLeave)
      return () => {
        element.removeEventListener('pointermove', onMove)
        element.removeEventListener('pointerleave', onLeave)
      }
    },
    { scope: ref },
  )

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  )
}
