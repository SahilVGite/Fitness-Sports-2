import { useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { finePointer } from '../../lib/utils'

// A ring that trails the mouse. The native cursor stays visible for accuracy.
export default function Cursor() {
  const root = useRef(null)
  const label = useRef(null)

  useGSAP(() => {
    if (!finePointer() || reducedMotion()) return undefined

    const element = root.current
    const moveX = gsap.quickTo(element, 'x', { duration: 0.35, ease: 'power3' })
    const moveY = gsap.quickTo(element, 'y', { duration: 0.35, ease: 'power3' })
    let visible = false

    const onMove = (event) => {
      if (!visible) {
        visible = true
        gsap.set(element, { x: event.clientX, y: event.clientY, autoAlpha: 1 })
      }
      moveX(event.clientX)
      moveY(event.clientY)
    }
    const onOver = (event) => {
      const target = event.target.closest?.('[data-cursor], a, button, input, label')
      const text = target?.dataset.cursor
      element.dataset.state = text ? 'label' : target ? 'hover' : 'idle'
      label.current.textContent = text || ''
    }
    const onLeave = () => {
      visible = false
      gsap.set(element, { autoAlpha: 0 })
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  })

  return (
    <div ref={root} aria-hidden="true" data-state="idle" className="cursor pointer-events-none invisible fixed top-0 left-0 z-[90]">
      <span ref={label} className="cursor-ring" />
    </div>
  )
}
