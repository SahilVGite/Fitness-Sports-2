import { useRef, useState } from 'react'
import { sports } from '../../data/content'
import { gsap, useGSAP } from '../../lib/gsap'
import { image } from '../../lib/utils'
import SectionHeading from '../ui/SectionHeading'
import TransitionLink from '../ui/TransitionLink'
import { ArrowIcon } from '../ui/icons'

// Hovering a row shows its photo, floating after the pointer.
export default function SportsList() {
  const area = useRef(null)
  const preview = useRef(null)
  const move = useRef(null)
  const [active, setActive] = useState(null)

  useGSAP(() => {
    gsap.set(preview.current, { xPercent: -50, yPercent: -50 })
    move.current = {
      x: gsap.quickTo(preview.current, 'x', { duration: 0.5, ease: 'power3' }),
      y: gsap.quickTo(preview.current, 'y', { duration: 0.5, ease: 'power3' }),
      tilt: gsap.quickTo(preview.current, 'rotation', { duration: 0.6, ease: 'power3' }),
    }
  })

  const onPointerMove = (event) => {
    const rect = area.current.getBoundingClientRect()
    move.current.x(event.clientX - rect.left)
    move.current.y(event.clientY - rect.top)
    move.current.tilt(gsap.utils.clamp(-10, 10, event.movementX * 0.6))
  }

  return (
    <section aria-labelledby="sports-title" className="container-x py-24">
      <SectionHeading id="sports-title" eyebrow="Sport performance" title="Train for your game" text="Gym strength is only half the job. We coach it all the way onto the court, track and pool." className="mb-12" />

      <div ref={area} className="relative" onPointerMove={onPointerMove} onPointerLeave={() => setActive(null)}>
        <ul className="border-t border-line">
          {sports.map((sport, index) => (
            <li key={sport.name} className="border-b border-line">
              <TransitionLink
                to="/programs#programs"
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(null)}
                className="group flex items-center gap-4 py-5 md:py-8"
              >
                <img src={image(sport.image)} alt="" loading="lazy" className="size-16 rounded-xl object-cover pointer-fine:hidden" />
                <span className="display text-[clamp(2.25rem,6.5vw,6rem)] transition-[translate,color] duration-500 group-hover:translate-x-6 group-hover:text-volt">
                  {sport.name}
                </span>
                <span className="ml-auto hidden text-sm font-bold tracking-wider text-mute uppercase md:block">{sport.meta}</span>
                <span className="ml-auto grid size-12 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:-rotate-45 group-hover:border-volt group-hover:bg-volt group-hover:text-ink md:ml-6">
                  <ArrowIcon />
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>

        <div ref={preview} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 hidden pointer-fine:block">
          <div className={`relative h-72 w-60 overflow-hidden rounded-2xl transition-[opacity,scale] duration-300 ${active === null ? 'scale-50 opacity-0' : 'scale-100 opacity-100'}`}>
            {sports.map((sport, index) => (
              <img
                key={sport.name}
                src={image(sport.image)}
                alt=""
                loading="lazy"
                className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-500 ${active === index ? 'scale-100 opacity-100' : 'scale-125 opacity-0'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
