import { useRef, useState } from 'react'
import { categories, programs } from '../../data/content'
import { Flip, gsap, reducedMotion, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { image } from '../../lib/utils'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'
import { ArrowIcon } from '../ui/icons'

export default function ProgramGrid({ onView }) {
  const root = useRef(null)
  const flipState = useRef(null)
  const [filter, setFilter] = useState('All')

  const choose = (category) => {
    if (category === filter) return
    // Record where cards are before React re-lays out the grid.
    if (!reducedMotion()) flipState.current = Flip.getState(root.current.querySelectorAll('.program-item'))
    setFilter(category)
  }

  useGSAP(
    () => {
      if (!flipState.current) {
        ScrollTrigger.refresh()
        return
      }
      Flip.from(flipState.current, {
        duration: 0.7,
        ease: 'power3.inOut',
        stagger: 0.02,
        absoluteOnLeave: true,
        onEnter: (items) => gsap.fromTo(items, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.15 }),
        onLeave: (items) => gsap.to(items, { opacity: 0, scale: 0.8, duration: 0.35 }),
        onComplete: () => ScrollTrigger.refresh(),
      })
      flipState.current = null
    },
    { dependencies: [filter], scope: root },
  )

  return (
    <section ref={root} id="programs" aria-labelledby="programs-title" className="container-x py-24">
      <SectionHeading id="programs-title" eyebrow="All programs" title="Find your room" className="mb-10" />

      <div role="group" aria-label="Filter programs" className="mb-10 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => choose(category)}
            className="rounded-full border border-line px-5 py-2.5 text-sm font-bold transition-colors hover:border-bone aria-pressed:border-volt aria-pressed:bg-volt aria-pressed:text-ink"
          >
            {category}
            <sup className="ml-1 opacity-60">{category === 'All' ? programs.length : programs.filter((item) => item.category === category).length}</sup>
          </button>
        ))}
      </div>

      <Reveal>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <li key={program.id} data-flip-id={program.id} className={`program-item ${filter === 'All' || filter === program.category ? '' : 'hidden'}`}>
              <TiltCard className="group h-[27rem] overflow-hidden rounded-3xl bg-panel">
                <img src={image(program.image)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-[scale] duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />

                <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <span className="rounded-full bg-ink/70 px-3 py-1.5 text-xs font-extrabold tracking-wider uppercase backdrop-blur-sm">{program.category}</span>
                  <span className="flex gap-1" role="img" aria-label={`Intensity ${program.intensity} out of 5`}>
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <span key={bar} className={`h-4 w-1.5 rounded-full ${bar <= program.intensity ? 'bg-volt' : 'bg-bone/25'}`} />
                    ))}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="display text-4xl">{program.name}</h3>
                  <p className="mt-2 text-sm text-bone/80">{program.blurb}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-bone/20 pt-4">
                    <p className="text-xs font-bold tracking-wider text-mute uppercase">
                      {program.level} · {program.minutes} min
                    </p>
                    <span className="grid size-10 place-items-center rounded-full bg-bone text-ink transition-all duration-500 group-hover:-rotate-45 group-hover:bg-volt">
                      <ArrowIcon className="size-4" />
                    </span>
                  </div>
                </div>

                <button type="button" data-cursor="View" onClick={() => onView(program)} className="absolute inset-0 z-10 rounded-3xl focus-visible:-outline-offset-4">
                  <span className="sr-only">View details for {program.name}</span>
                </button>
              </TiltCard>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
