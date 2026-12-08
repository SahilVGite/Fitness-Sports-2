import { useRef } from 'react'
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '../../lib/gsap'

/** Endless text strip that speeds up, reverses and skews with scroll velocity. */
export default function Marquee({ items, reverse = false, className = '' }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      const track = root.current.firstElementChild
      const loop = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: 30, ease: 'none', repeat: -1 },
      )
      // Start far into the repeats so the loop can also run backwards.
      loop.totalTime(loop.duration() * 100)

      const skew = gsap.quickTo(track, 'skewX', { duration: 0.4, ease: 'power3' })

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity()
          const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(velocity) / 350)
          gsap.to(loop, {
            timeScale: boost * self.direction,
            duration: 0.2,
            overwrite: true,
            onComplete: () => {
              gsap.to(loop, { timeScale: self.direction, duration: 1 })
              skew(0)
            },
          })
          skew(gsap.utils.clamp(-8, 8, velocity / -300))
        },
      })
    },
    { scope: root },
  )

  const half = [...items, ...items]

  return (
    <div ref={root} className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="flex w-max will-change-transform">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
            {half.map((item, index) => (
              <li key={`${item}-${index}`} aria-hidden={index >= items.length || undefined} className="display flex items-center">
                <span className="px-6">{item}</span>
                <span className="text-[0.5em]">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
