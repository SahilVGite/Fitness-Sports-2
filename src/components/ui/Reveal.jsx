import { useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'

/** Fades content up on scroll. With `stagger`, animates the children one by one. */
export default function Reveal({ as: Tag = 'div', children, className = '', stagger, y = 48, ...props }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.from(stagger ? ref.current.children : ref.current, {
        y,
        autoAlpha: 0,
        duration: 1,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className} {...props}>
      {children}
    </Tag>
  )
}
