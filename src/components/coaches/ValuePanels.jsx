import { useState } from 'react'
import { values } from '../../data/content'
import { image } from '../../lib/utils'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// Hover, focus or tap a panel to open it.
export default function ValuePanels() {
  const [active, setActive] = useState(0)

  return (
    <section aria-labelledby="values-title" className="container-x py-24">
      <SectionHeading id="values-title" eyebrow="What we stand for" title="House rules" className="mb-12" />

      <Reveal className="flex flex-col gap-3 lg:h-[34rem] lg:flex-row">
        {values.map((value, index) => {
          const isActive = active === index
          return (
            <button
              key={value.title}
              type="button"
              aria-expanded={isActive}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              className={`group relative min-w-0 shrink-0 overflow-hidden rounded-3xl text-left transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:h-auto lg:shrink lg:basis-0 ${isActive ? 'h-80 lg:grow-[4]' : 'h-24 lg:grow'}`}
            >
              <img src={image(value.image)} alt="" loading="lazy" className={`absolute inset-0 size-full object-cover transition-[scale,filter] duration-700 ${isActive ? 'scale-100' : 'scale-125 brightness-50 grayscale'}`} />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <span className="display absolute top-4 left-6 text-2xl text-volt">0{index + 1}</span>

              <span className={`display absolute bottom-8 left-1/2 hidden origin-left translate-x-3 -rotate-90 text-3xl whitespace-nowrap transition-opacity lg:block ${isActive ? 'opacity-0' : 'opacity-100'}`}>
                {value.title}
              </span>

              <span className="absolute inset-x-0 bottom-0 block p-6">
                <span className={`display block text-3xl md:text-5xl ${isActive ? '' : 'lg:invisible'}`}>{value.title}</span>
                <span className={`mt-3 block max-w-md leading-relaxed text-bone/85 transition-all duration-500 ${isActive ? 'translate-y-0 opacity-100 delay-300' : 'hidden translate-y-4 opacity-0'}`}>
                  {value.text}
                </span>
              </span>
            </button>
          )
        })}
      </Reveal>
    </section>
  )
}
