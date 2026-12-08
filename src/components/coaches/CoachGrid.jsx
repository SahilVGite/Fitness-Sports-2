import { useRef, useState } from 'react'
import { coaches } from '../../data/content'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { image } from '../../lib/utils'
import SectionHeading from '../ui/SectionHeading'
import { PlusIcon } from '../ui/icons'

export default function CoachGrid() {
  const root = useRef(null)
  const [open, setOpen] = useState(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.utils.toArray('.coach-card').forEach((card) => {
        gsap.fromTo(
          card,
          { clipPath: 'inset(100% 0% 0% 0% round 24px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: { trigger: card.parentElement, start: 'top 85%', once: true } },
        )
      })
      const media = gsap.matchMedia()
      media.add('(min-width: 1024px)', () => {
        gsap.utils.toArray('.coach-item:nth-child(even)').forEach((item) => {
          gsap.fromTo(item, { y: 90 }, { y: -30, ease: 'none', scrollTrigger: { trigger: '.coach-list', start: 'top bottom', end: 'bottom top', scrub: true } })
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-labelledby="coaches-title" className="container-x py-24">
      <SectionHeading id="coaches-title" eyebrow="Head coaches" title="Meet your corner" text="Tap a card to read more. Come and say hello on the floor." className="mb-14" />

      <ul className="coach-list grid gap-5 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        {coaches.map((coach, index) => {
          const isOpen = open === index
          return (
            <li key={coach.name} className="coach-item">
              <article className="coach-card group relative h-[30rem] overflow-hidden rounded-3xl bg-panel">
                <img
                  src={image(coach.image)}
                  alt={coach.name}
                  loading="lazy"
                  className={`size-full object-cover transition-[scale,filter] duration-700 group-hover:scale-110 group-hover:grayscale-0 ${isOpen ? 'scale-110' : 'grayscale'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

                <div className={`absolute inset-0 flex flex-col justify-end bg-volt p-6 text-ink transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isOpen ? '[clip-path:circle(150%_at_100%_0%)]' : '[clip-path:circle(0%_at_100%_0%)]'}`} aria-hidden={!isOpen}>
                  <p className="display text-7xl">{coach.years}</p>
                  <p className="text-xs font-extrabold tracking-widest uppercase">Years coaching</p>
                  <p className="mt-5 mb-28 text-lg leading-relaxed font-semibold">{coach.bio}</p>
                </div>

                <div className={`absolute inset-x-0 bottom-0 p-6 transition-colors duration-500 ${isOpen ? 'text-ink' : ''}`}>
                  <p className="text-xs font-extrabold tracking-widest uppercase">{coach.role}</p>
                  <h3 className="display mt-1 text-3xl">{coach.name}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {coach.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-current/40 px-3 py-1 text-xs font-bold">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  data-cursor={isOpen ? 'Close' : 'Bio'}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="absolute inset-0 rounded-3xl focus-visible:-outline-offset-4"
                >
                  <span className="sr-only">
                    {isOpen ? 'Hide' : 'Show'} bio for {coach.name}
                  </span>
                  <span className={`absolute top-5 right-5 grid size-11 place-items-center rounded-full transition-all duration-500 ${isOpen ? 'rotate-45 bg-ink text-bone' : 'bg-volt text-ink'}`}>
                    <PlusIcon />
                  </span>
                </button>
              </article>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
