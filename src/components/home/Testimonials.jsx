import { useRef } from 'react'
import { testimonials } from '../../data/content'
import { Draggable, gsap, useGSAP } from '../../lib/gsap'
import SectionHeading from '../ui/SectionHeading'
import { ArrowIcon } from '../ui/icons'

// Drag (with momentum) or use the arrows.
export default function Testimonials() {
  const root = useRef(null)
  const viewport = useRef(null)
  const track = useRef(null)
  const drag = useRef(null)

  const minX = () => Math.min(0, viewport.current.clientWidth - track.current.scrollWidth)

  useGSAP(
    () => {
      ;[drag.current] = Draggable.create(track.current, {
        type: 'x',
        inertia: true,
        edgeResistance: 0.85,
        bounds: { minX: minX(), maxX: 0 },
      })
      const onResize = () => drag.current.applyBounds({ minX: minX(), maxX: 0 })
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    },
    { scope: root },
  )

  const slide = (direction) => {
    const card = track.current.firstElementChild
    const step = card.offsetWidth + parseFloat(getComputedStyle(track.current).columnGap)
    const x = gsap.utils.clamp(minX(), 0, gsap.getProperty(track.current, 'x') - direction * step)
    gsap.to(track.current, { x, duration: 0.7, ease: 'power3.out', onUpdate: () => drag.current.update() })
  }

  return (
    <section ref={root} aria-labelledby="stories-title" className="overflow-hidden py-24">
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="stories-title" eyebrow="Member stories" title="Earned, not given" />
          <div className="flex gap-3">
            {[
              [-1, 'Previous story', 'rotate-180'],
              [1, 'Next story', ''],
            ].map(([direction, label, rotate]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => slide(direction)}
                className="grid size-14 place-items-center rounded-full border border-line transition-colors hover:border-volt hover:bg-volt hover:text-ink"
              >
                <ArrowIcon className={`size-5 ${rotate}`} />
              </button>
            ))}
          </div>
        </div>

        <div ref={viewport} data-cursor="Drag">
          <ul ref={track} className="flex w-max cursor-grab gap-5 active:cursor-grabbing">
            {testimonials.map((item) => (
              <li key={item.name} className="w-[80vw] max-w-md shrink-0 select-none">
                <figure className="flex h-full flex-col justify-between gap-10 rounded-3xl border border-line bg-panel p-8 transition-colors hover:border-volt">
                  <blockquote className="text-xl leading-relaxed font-semibold md:text-2xl">“{item.quote}”</blockquote>
                  <figcaption className="flex items-center gap-4">
                    <span aria-hidden="true" className="display grid size-12 place-items-center rounded-full bg-volt text-lg text-ink">
                      {item.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-extrabold">{item.name}</span>
                      <span className="block text-sm text-mute">{item.detail}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-xs text-mute">Sample quotes. Replace with real member feedback before launch.</p>
      </div>
    </section>
  )
}
