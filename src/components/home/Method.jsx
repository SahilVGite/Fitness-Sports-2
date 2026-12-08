import { useRef } from 'react'
import { method } from '../../data/content'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { image } from '../../lib/utils'
import SectionHeading from '../ui/SectionHeading'
import { CheckIcon } from '../ui/icons'

const themes = ['bg-panel text-bone border border-line', 'bg-volt text-ink', 'bg-bone text-ink', 'bg-ember text-ink']

// Cards stick to the top and stack; each one shrinks as the next arrives.
export default function Method() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      const cards = gsap.utils.toArray('.method-card')
      cards.slice(0, -1).forEach((card, index) => {
        gsap.to(card.firstElementChild, {
          scale: 0.9 + index * 0.025,
          filter: 'brightness(0.55)',
          ease: 'none',
          scrollTrigger: { trigger: cards[index + 1], start: 'top bottom', end: 'top 20%', scrub: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-labelledby="method-title" className="container-x py-24">
      <SectionHeading
        id="method-title"
        eyebrow="The method"
        title="Four steps. On repeat."
        text="Progress is not luck. This is the loop every member runs, whether the goal is a first pull-up or a podium."
        className="mb-14"
      />

      <ol>
        {method.map((step, index) => (
          <li key={step.title} className="method-card sticky mb-[8vh] last:mb-0" style={{ top: `calc(5.5rem + ${index * 1.1}rem)` }}>
            <article className={`grid h-[min(36rem,calc(100svh-11rem))] min-h-[28rem] origin-top grid-rows-[1fr_auto] overflow-hidden rounded-3xl md:grid-cols-2 md:grid-rows-1 ${themes[index]}`}>
              <div className="relative order-2 flex flex-col justify-between p-6 md:order-1 md:p-12">
                <p className="display hidden text-8xl opacity-30 md:block">0{index + 1}</p>
                <div>
                  <h3 className="display text-5xl md:text-7xl">{step.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed opacity-80 md:mt-5 md:text-lg">{step.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 md:mt-7">
                    {step.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm font-extrabold">
                        <CheckIcon className="size-4" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative order-1 min-h-0 md:order-2">
                <img src={image(step.image)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
