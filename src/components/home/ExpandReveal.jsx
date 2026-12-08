import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { image } from '../../lib/utils'

const zones = [
  ['Strength floor', 'Racks, platforms and dumbbells without the queue.'],
  ['Turf lane', 'Sleds, ropes and sprints on a dedicated strip.'],
  ['Recovery studio', 'A quiet room for mobility and breath work.'],
]

// Pinned: a window onto the club grows to fill the screen as you scroll.
export default function ExpandReveal() {
  const root = useRef(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: '.xp-stage', start: 'top top', end: '+=180%', pin: true, scrub: 0.8 },
          })
          .fromTo('.xp-media', { clipPath: 'inset(30% 28% 30% 28% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1 })
          .fromTo('.xp-img', { scale: 1.4 }, { scale: 1, duration: 1 }, 0)
          .to('.xp-top', { xPercent: -120, duration: 0.9 }, 0)
          .to('.xp-bottom', { xPercent: 120, duration: 0.9 }, 0)
          .fromTo('.xp-shade', { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.85)
          .from('.xp-copy > *', { y: 70, autoAlpha: 0, stagger: 0.1, duration: 0.35 }, 0.9)
          .to({}, { duration: 0.35 })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-label="Inside the club">
      <div className="xp-stage relative h-svh min-h-[36rem] overflow-hidden">
        <div className="xp-media absolute inset-0">
          <img src={image('club-floor')} alt="The training floor with rows of cardio machines" loading="lazy" className="xp-img size-full object-cover" />
          <div className="xp-shade absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/25" />
        </div>

        <div aria-hidden="true" className="display pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-[clamp(5rem,17vw,15rem)] mix-blend-difference motion-reduce:hidden">
          <span className="xp-top">Step</span>
          <span className="xp-bottom">Inside</span>
        </div>

        <div className="xp-copy container-x absolute inset-x-0 bottom-0 pb-10 md:pb-16">
          <h2 className="display text-[clamp(2.5rem,6vw,5.5rem)]">
            Built for athletes.
            <br />
            <span className="text-volt">Open to everyone.</span>
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {zones.map(([title, text]) => (
              <li key={title} className="border-t border-bone/25 pt-3">
                <h3 className="font-extrabold tracking-wide uppercase">{title}</h3>
                <p className="mt-1 text-sm text-bone/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
