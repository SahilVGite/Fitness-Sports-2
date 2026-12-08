import { useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { finePointer, trackSpotlight } from '../../lib/utils'

/** A card that tilts in 3D toward the pointer and catches a spotlight. */
export default function TiltCard({ children, className = '', max = 9 }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (!finePointer() || reducedMotion()) return undefined

      const element = ref.current
      gsap.set(element, { transformPerspective: 900 })
      const rotateX = gsap.quickTo(element, 'rotationX', { duration: 0.5, ease: 'power3' })
      const rotateY = gsap.quickTo(element, 'rotationY', { duration: 0.5, ease: 'power3' })

      const onMove = (event) => {
        const rect = element.getBoundingClientRect()
        rotateY(((event.clientX - rect.left) / rect.width - 0.5) * max)
        rotateX(-((event.clientY - rect.top) / rect.height - 0.5) * max)
      }
      const onLeave = () => {
        rotateX(0)
        rotateY(0)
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
    <div ref={ref} onPointerMove={trackSpotlight} className={`spotlight relative ${className}`}>
      {children}
    </div>
  )
}
