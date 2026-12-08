import { Fragment, useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { image } from '../../lib/utils'

const words = (text) => text.split(' ')

// Strings are words; objects are photos set inline with the sentence.
const parts = [
  ...words('We don’t just open the doors. We build'),
  { photo: 'strength' },
  ...words('stronger bodies, sharper minds and a crew'),
  { photo: 'runners' },
  ...words('that notices when you’re missing. Whatever your sport'),
  { photo: 'swimming' },
  ...words('this is your home ground.'),
]

export default function Manifesto() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.fromTo(
        '.manifesto-item',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.manifesto-text', start: 'top 80%', end: 'bottom 55%', scrub: true },
        },
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} className="container-x py-32 md:py-44">
      <p className="eyebrow mb-10">Why we exist</p>
      <p className="manifesto-text display max-w-6xl text-[clamp(2.25rem,5.6vw,5.25rem)] leading-[1.16]">
        {parts.map((part, index) => (
          <Fragment key={index}>
            {typeof part === 'string' ? (
              <span className="manifesto-item inline-block">{part}</span>
            ) : (
              <span className="manifesto-item group inline-block h-[0.82em] w-[1.7em] overflow-hidden rounded-full align-baseline transition-[width] duration-500 hover:w-[2.8em]">
                <img src={image(part.photo)} alt="" loading="lazy" className="size-full object-cover" />
              </span>
            )}{' '}
          </Fragment>
        ))}
      </p>
    </section>
  )
}
