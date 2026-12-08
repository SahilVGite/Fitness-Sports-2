import { useRef } from 'react'
import { story } from '../../data/content'
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '../../lib/gsap'

// The big year stays put while the chapters scroll past it.
export default function Timeline() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      const items = gsap.utils.toArray('.story-item')

      gsap.fromTo('.story-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.story-list', start: 'top 55%', end: 'bottom 55%', scrub: true } })

      items.forEach((item, index) => {
        gsap.set(item, { opacity: index === 0 ? 1 : 0.25 })
        ScrollTrigger.create({
          trigger: item,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            gsap.to(item, { opacity: self.isActive ? 1 : 0.25, duration: 0.4 })
            if (self.isActive) gsap.to('.year-reel', { yPercent: (-100 * index) / items.length, duration: 0.7, ease: 'power3.inOut' })
          },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-labelledby="story-title" className="container-x grid gap-x-16 py-24 lg:grid-cols-2">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:self-start">
        <p className="eyebrow">Our story</p>
        <h2 id="story-title" className="display mt-4 text-[clamp(2.75rem,5vw,4.5rem)]">
          Ten years of showing up
        </h2>
        <div aria-hidden="true" className="display mt-6 hidden h-[1em] overflow-hidden text-[clamp(8rem,17vw,16rem)] leading-none text-volt lg:block">
          <div className="year-reel">
            {story.map((chapter) => (
              <span key={chapter.year} className="block h-[1em] leading-none">
                {chapter.year}
              </span>
            ))}
          </div>
        </div>
      </div>

      <ol className="story-list relative mt-10 lg:mt-0 lg:py-[20svh]">
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-line" />
        <span aria-hidden="true" className="story-fill absolute inset-y-0 left-0 w-0.5 origin-top bg-volt" />
        {story.map((chapter) => (
          <li key={chapter.year} className="story-item flex min-h-[16rem] flex-col justify-center pl-8 lg:min-h-[55svh] lg:pl-14">
            <p className="display text-5xl text-volt lg:sr-only">{chapter.year}</p>
            <h3 className="display mt-2 text-4xl md:text-5xl">{chapter.title}</h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-mute">{chapter.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
